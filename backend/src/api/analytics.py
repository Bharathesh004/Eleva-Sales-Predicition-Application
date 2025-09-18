from flask import Blueprint, jsonify, request
from src.data_processing.data_loader import DataLoader
from config import Config
import pandas as pd
import logging

analytics_bp = Blueprint('analytics', __name__)
logger = logging.getLogger(__name__)

@analytics_bp.route('/overview')
def overview():
    """Get general analytics overview"""
    try:
        data_loader = DataLoader(Config.RAW_DATA_PATH)
        tables = data_loader.load_all_tables()
        
        orders = tables.get('orders')
        order_items = tables.get('order_items')
        customers = tables.get('customers')
        
        if orders is None or order_items is None:
            return jsonify({'error': 'Required data not available'}), 500
        
        # Basic statistics
        total_orders = len(orders)
        total_revenue = order_items['price'].sum()
        avg_order_value = order_items.groupby('order_id')['price'].sum().mean()
        unique_customers = orders['customer_id'].nunique()
        
        # Geographic distribution
        if customers is not None:
            state_distribution = customers['customer_state'].value_counts().head(10).to_dict()
        else:
            state_distribution = {}
        
        return jsonify({
            'total_orders': int(total_orders),
            'total_revenue': round(float(total_revenue), 2),
            'average_order_value': round(float(avg_order_value), 2),
            'unique_customers': int(unique_customers),
            'top_states': state_distribution
        })
        
    except Exception as e:
        logger.error(f"Overview analytics error: {str(e)}")
        return jsonify({
            'error': 'Analytics failed',
            'details': str(e)
        }), 500

@analytics_bp.route('/geographic')
def geographic_analytics():
    """Get geographic analytics"""
    try:
        data_loader = DataLoader(Config.RAW_DATA_PATH)
        tables = data_loader.load_all_tables()
        
        customers = tables.get('customers')
        orders = tables.get('orders')
        order_items = tables.get('order_items')
        
        if any(df is None for df in [customers, orders, order_items]):
            return jsonify({'error': 'Required data not available'}), 500
        
        # Merge data for geographic analysis
        geo_data = orders.merge(customers, on='customer_id', how='inner')
        geo_data = geo_data.merge(
            order_items.groupby('order_id').agg({
                'price': 'sum',
                'freight_value': 'sum'
            }).reset_index(), 
            on='order_id', 
            how='inner'
        )
        
        # State-wise analysis
        state_analysis = geo_data.groupby('customer_state').agg({
            'order_id': 'count',
            'price': ['sum', 'mean'],
            'freight_value': 'mean'
        }).round(2)
        
        state_analysis.columns = ['order_count', 'total_revenue', 'avg_order_value', 'avg_freight']
        state_data = state_analysis.to_dict('index')
        
        # City-wise top performers
        city_analysis = geo_data.groupby(['customer_state', 'customer_city']).agg({
            'price': 'sum',
            'order_id': 'count'
        }).reset_index().sort_values('price', ascending=False).head(20)
        
        top_cities = city_analysis.to_dict('records')
        
        return jsonify({
            'state_analysis': state_data,
            'top_cities': top_cities
        })
        
    except Exception as e:
        logger.error(f"Geographic analytics error: {str(e)}")
        return jsonify({
            'error': 'Geographic analytics failed',
            'details': str(e)
        }), 500

@analytics_bp.route('/temporal')
def temporal_analytics():
    """Get time-based analytics"""
    try:
        data_loader = DataLoader(Config.RAW_DATA_PATH)
        tables = data_loader.load_all_tables()
        
        orders = tables.get('orders')
        order_items = tables.get('order_items')
        
        if orders is None or order_items is None:
            return jsonify({'error': 'Required data not available'}), 500
        
        # Merge orders with items
        temporal_data = orders.merge(order_items, on='order_id', how='inner')
        temporal_data['order_purchase_timestamp'] = pd.to_datetime(temporal_data['order_purchase_timestamp'])
        
        # Monthly trends
        temporal_data['year_month'] = temporal_data['order_purchase_timestamp'].dt.to_period('M')
        monthly_trends = temporal_data.groupby('year_month').agg({
            'order_id': 'nunique',
            'price': 'sum'
        }).reset_index()
        monthly_trends['year_month'] = monthly_trends['year_month'].astype(str)
        
        # Day of week analysis
        temporal_data['day_of_week'] = temporal_data['order_purchase_timestamp'].dt.day_name()
        dow_analysis = temporal_data.groupby('day_of_week')['price'].sum().to_dict()
        
        # Seasonal patterns
        temporal_data['month'] = temporal_data['order_purchase_timestamp'].dt.month
        seasonal_analysis = temporal_data.groupby('month')['price'].sum().to_dict()
        
        return jsonify({
            'monthly_trends': monthly_trends.to_dict('records'),
            'day_of_week_analysis': dow_analysis,
            'seasonal_analysis': seasonal_analysis
        })
        
    except Exception as e:
        logger.error(f"Temporal analytics error: {str(e)}")
        return jsonify({
            'error': 'Temporal analytics failed',
            'details': str(e)
        }), 500