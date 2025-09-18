from flask import Blueprint, jsonify, request
from src.data_processing.data_loader import DataLoader
from config import Config
import os

main_bp = Blueprint('main', __name__)

@main_bp.route('/')
def index():
    return jsonify({
        'message': 'Eleva Analytics API',
        'version': '1.0.0',
        'endpoints': [
            '/api/predictions/sales',
            '/api/predictions/delivery',
            '/api/predictions/satisfaction',
            '/api/analytics/overview',
            '/api/analytics/geographic',
            '/api/analytics/temporal'
        ]
    })

@main_bp.route('/health')
def health_check():
    """Health check endpoint"""
    data_loader = DataLoader(Config.RAW_DATA_PATH)
    
    # Check if data files exist
    required_files = [
        'olist_orders_dataset.csv',
        'olist_order_items_dataset.csv',
        'olist_customers_dataset.csv'
    ]
    
    file_status = {}
    for filename in required_files:
        filepath = os.path.join(Config.RAW_DATA_PATH, filename)
        file_status[filename] = os.path.exists(filepath)
    
    return jsonify({
        'status': 'healthy',
        'data_files': file_status,
        'models_path': Config.MODEL_PATH
    })

@main_bp.route('/api/data/info')
def data_info():
    """Get information about loaded data"""
    try:
        data_loader = DataLoader(Config.RAW_DATA_PATH)
        tables = data_loader.load_all_tables()
        validation = data_loader.validate_data()
        
        return jsonify({
            'status': 'success',
            'tables_info': validation
        })
    
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500