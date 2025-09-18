from flask import Blueprint, jsonify, request
from src.models.sales_predictor import SalesPredictor
from src.data_processing.data_loader import DataLoader
from config import Config
import pandas as pd
import os
import logging

predictions_bp = Blueprint('predictions', __name__)
logger = logging.getLogger(__name__)

# Global model instances
sales_model = SalesPredictor()

@predictions_bp.route('/train-model', methods=['POST'])
def train_model():
    """Train the sales prediction model explicitly"""
    try:
        logger.info("Starting model training...")
        
        # Check if data path exists
        if not os.path.exists(Config.RAW_DATA_PATH):
            return jsonify({
                'error': 'Data path not found',
                'path': Config.RAW_DATA_PATH,
                'message': 'Please ensure the raw data files are in the correct location'
            }), 404
        
        # Load data
        logger.info(f"Loading data from: {Config.RAW_DATA_PATH}")
        data_loader = DataLoader(Config.RAW_DATA_PATH)
        
        try:
            tables = data_loader.load_all_tables()
            logger.info(f"Loaded tables: {list(tables.keys())}")
            
            # Check if required tables exist
            required_tables = ['orders', 'order_items', 'customers']
            missing_tables = [table for table in required_tables if table not in tables]
            
            if missing_tables:
                return jsonify({
                    'error': 'Missing required tables',
                    'missing_tables': missing_tables,
                    'available_tables': list(tables.keys())
                }), 400
            
            # Log table shapes for debugging
            for table_name, table_df in tables.items():
                logger.info(f"Table {table_name}: {table_df.shape} - Columns: {table_df.columns.tolist()[:10]}")
            
        except Exception as e:
            logger.error(f"Failed to load tables: {str(e)}")
            return jsonify({
                'error': 'Failed to load data tables',
                'details': str(e)
            }), 500
        
        # Train model
        logger.info("Training model...")
        try:
            metrics = sales_model.train(tables)
            logger.info(f"Training completed. Metrics: {metrics}")
            
            # Save model
            model_path = Config.SALES_MODEL_PATH
            os.makedirs(os.path.dirname(model_path), exist_ok=True)
            sales_model.save_model(model_path)
            logger.info(f"Model saved to: {model_path}")
            
            return jsonify({
                'message': 'Model trained successfully',
                'metrics': metrics,
                'model_path': model_path,
                'feature_count': len(sales_model.get_feature_names()),
                'available_states': [col.replace('state_', '') for col in sales_model.get_state_columns()]
            })
            
        except Exception as e:
            logger.error(f"Training failed: {str(e)}", exc_info=True)
            return jsonify({
                'error': 'Model training failed',
                'details': str(e)
            }), 500
            
    except Exception as e:
        logger.error(f"Training endpoint error: {str(e)}", exc_info=True)
        return jsonify({
            'error': 'Training process failed',
            'details': str(e)
        }), 500

@predictions_bp.route('/sales', methods=['POST'])
def predict_sales():
    """Predict sales for given parameters"""
    try:
        data = request.get_json()
        logger.info(f"Received request data: {data}")
        
        # Validate input
        required_fields = ['month', 'state', 'historical_sales']
        for field in required_fields:
            if field not in data:
                return jsonify({
                    'error': f'Missing required field: {field}'
                }), 400
        
        # Validate month range
        if not (1 <= data['month'] <= 12):
            return jsonify({
                'error': 'Month must be between 1 and 12'
            }), 400
        
        # Validate historical_sales
        if not isinstance(data['historical_sales'], list):
            return jsonify({
                'error': 'historical_sales must be a list'
            }), 400
        
        # Check if model is trained
        if not sales_model.is_trained:
            model_path = Config.SALES_MODEL_PATH
            logger.info(f"Model not loaded. Checking path: {model_path}")
            
            if os.path.exists(model_path):
                try:
                    sales_model.load_model(model_path)
                    logger.info("Model loaded successfully")
                except Exception as e:
                    logger.error(f"Failed to load model: {str(e)}")
                    return jsonify({
                        'error': 'Failed to load trained model',
                        'details': str(e),
                        'suggestion': 'Try calling POST /train-model first'
                    }), 500
            else:
                return jsonify({
                    'error': 'Model not trained',
                    'message': 'No trained model found. Please train the model first.',
                    'suggestion': 'Call POST /train-model to train a new model',
                    'model_path': model_path
                }), 400
        
        # Prepare prediction input
        prediction_data = {
            'month': data['month'],
            'quarter': (data['month'] - 1) // 3 + 1,
            'total_freight': data.get('estimated_freight', 100),
            'order_count': data.get('estimated_orders', 50),
            'sales_lag_1': data['historical_sales'][0] if len(data['historical_sales']) > 0 else 0,
            'sales_lag_2': data['historical_sales'][1] if len(data['historical_sales']) > 1 else 0,
            'sales_lag_3': data['historical_sales'][2] if len(data['historical_sales']) > 2 else 0,
        }
        
        logger.info(f"Base prediction data: {prediction_data}")
        
        # Handle state encoding
        available_states = sales_model.get_state_columns()
        requested_state_col = f"state_{data['state']}"
        
        # Initialize all state columns to 0
        for state_col in available_states:
            prediction_data[state_col] = 0
            
        # Set the requested state to 1 if it exists
        if requested_state_col in available_states:
            prediction_data[requested_state_col] = 1
            logger.info(f"Found matching state: {requested_state_col}")
        else:
            logger.warning(f"State {data['state']} not in training data. Using default (all states = 0)")
        
        logger.info(f"Final prediction data keys: {list(prediction_data.keys())}")
        
        # Make prediction
        prediction = sales_model.predict(prediction_data)
        
        return jsonify({
            'prediction': round(prediction, 2),
            'currency': 'BRL',
            'period': f"Month {data['month']}",
            'quarter': f"Q{(data['month'] - 1) // 3 + 1}",
            'state': data['state'],
            'state_recognized': requested_state_col in available_states,
            'confidence': 'medium'
        })
        
    except Exception as e:
        logger.error(f"Sales prediction error: {str(e)}", exc_info=True)
        return jsonify({
            'error': 'Prediction failed',
            'details': str(e)
        }), 500

@predictions_bp.route('/model-info', methods=['GET'])
def get_model_info():
    """Get information about the loaded model"""
    try:
        if not sales_model.is_trained:
            model_path = Config.SALES_MODEL_PATH
            return jsonify({
                'is_trained': False,
                'message': 'Model not trained yet',
                'model_path': model_path,
                'model_exists': os.path.exists(model_path),
                'data_path': Config.RAW_DATA_PATH,
                'data_exists': os.path.exists(Config.RAW_DATA_PATH),
                'suggestion': 'Call POST /train-model to train the model'
            })
        
        return jsonify({
            'is_trained': True,
            'feature_columns': sales_model.get_feature_names(),
            'state_columns': sales_model.get_state_columns(),
            'available_states': [col.replace('state_', '') for col in sales_model.get_state_columns()],
            'total_features': len(sales_model.get_feature_names())
        })
        
    except Exception as e:
        logger.error(f"Model info error: {str(e)}")
        return jsonify({
            'error': 'Failed to get model info',
            'details': str(e)
        }), 500

@predictions_bp.route('/delivery', methods=['POST'])
def predict_delivery():
    """Predict delivery time"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        state = data.get('state', 'SP')
        category = data.get('category', 'other')
        
        base_time = 10
        state_modifier = {'SP': 0, 'RJ': 1, 'MG': 2, 'RS': 3}.get(state, 5)
        category_modifier = {'electronics': 2, 'books': -1, 'clothing': 1}.get(category, 0)
        
        predicted_days = max(1, base_time + state_modifier + category_modifier)
        
        return jsonify({
            'predicted_delivery_days': predicted_days,
            'state': state,
            'category': category,
            'confidence': 'high'
        })
        
    except Exception as e:
        return jsonify({'error': 'Prediction failed', 'details': str(e)}), 500

@predictions_bp.route('/satisfaction', methods=['POST'])
def predict_satisfaction():
    """Predict customer satisfaction"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        delivery_time = data.get('delivery_time_days', 15)
        price = data.get('price', 100)
        
        base_score = 4.0
        if delivery_time > 20:
            base_score -= 0.5
        if delivery_time < 10:
            base_score += 0.3
        if price > 200:
            base_score -= 0.2
        
        satisfaction_score = max(1.0, min(5.0, base_score))
        
        return jsonify({
            'predicted_satisfaction': round(satisfaction_score, 2),
            'scale': '1-5 stars',
            'confidence': 'medium'
        })
        
    except Exception as e:
        return jsonify({'error': 'Prediction failed', 'details': str(e)}), 500

@predictions_bp.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'sales_model_trained': sales_model.is_trained,
        'available_endpoints': ['/sales', '/delivery', '/satisfaction', '/model-info', '/train-model']
    })