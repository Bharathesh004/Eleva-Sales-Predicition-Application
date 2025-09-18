import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score
import joblib
import logging
from typing import Dict, Any, Optional, Union

logger = logging.getLogger(__name__)

class SalesPredictor:
    def __init__(self):
        self.model = None
        self.feature_columns = []
        self.state_columns = []  # Store actual state columns from training
        self.is_trained = False
    
    def prepare_features(self, data: Dict[str, pd.DataFrame]) -> pd.DataFrame:
        """Prepare features for sales prediction"""
        orders = data['orders'].copy()
        order_items = data['order_items'].copy()
        customers = data['customers'].copy()
        
        # Merge order data
        sales_data = orders.merge(order_items, on='order_id', how='inner')
        sales_data = sales_data.merge(customers, on='customer_id', how='left')
        
        # Convert dates
        sales_data['order_purchase_timestamp'] = pd.to_datetime(sales_data['order_purchase_timestamp'])
        sales_data['year'] = sales_data['order_purchase_timestamp'].dt.year
        sales_data['month'] = sales_data['order_purchase_timestamp'].dt.month
        sales_data['day_of_week'] = sales_data['order_purchase_timestamp'].dt.dayofweek
        sales_data['quarter'] = sales_data['order_purchase_timestamp'].dt.quarter
        
        # Aggregate by month and state
        monthly_sales = sales_data.groupby(['year', 'month', 'customer_state']).agg({
            'price': 'sum',
            'freight_value': 'sum',
            'order_id': 'nunique'
        }).reset_index()
        
        monthly_sales.columns = ['year', 'month', 'state', 'total_sales', 'total_freight', 'order_count']
        
        # Add quarter column to monthly_sales
        monthly_sales['quarter'] = ((monthly_sales['month'] - 1) // 3) + 1
        
        # Create lag features
        monthly_sales = monthly_sales.sort_values(['state', 'year', 'month'])
        monthly_sales['sales_lag_1'] = monthly_sales.groupby('state')['total_sales'].shift(1)
        monthly_sales['sales_lag_2'] = monthly_sales.groupby('state')['total_sales'].shift(2)
        monthly_sales['sales_lag_3'] = monthly_sales.groupby('state')['total_sales'].shift(3)
        
        # One-hot encode state
        state_dummies = pd.get_dummies(monthly_sales['state'], prefix='state')
        monthly_sales = pd.concat([monthly_sales, state_dummies], axis=1)
        
        # Store state columns for later use
        self.state_columns = [col for col in state_dummies.columns]
        
        # Drop rows with NaN (due to lag features)
        monthly_sales = monthly_sales.dropna()
        
        logger.info(f"Training data shape: {monthly_sales.shape}")
        logger.info(f"Available states: {self.state_columns}")
        logger.info(f"Sample of training data columns: {monthly_sales.columns.tolist()}")
        
        return monthly_sales
    
    def train(self, data: Dict[str, pd.DataFrame]) -> Dict[str, Any]:
        """Train the sales prediction model"""
        df = self.prepare_features(data)
        
        # Define features and target
        feature_cols = ['month', 'quarter', 'total_freight', 'order_count', 
                       'sales_lag_1', 'sales_lag_2', 'sales_lag_3'] + self.state_columns
        
        self.feature_columns = feature_cols
        X = df[feature_cols]
        y = df['total_sales']
        
        logger.info(f"Feature columns: {self.feature_columns}")
        logger.info(f"Training features shape: {X.shape}")
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        
        # Train model
        self.model = RandomForestRegressor(n_estimators=100, random_state=42)
        self.model.fit(X_train, y_train)
        
        # Evaluate
        train_pred = self.model.predict(X_train)
        test_pred = self.model.predict(X_test)
        
        metrics = {
            'train_mae': mean_absolute_error(y_train, train_pred),
            'test_mae': mean_absolute_error(y_test, test_pred),
            'train_r2': r2_score(y_train, train_pred),
            'test_r2': r2_score(y_test, test_pred),
            'n_features': len(feature_cols),
            'feature_names': feature_cols
        }
        
        self.is_trained = True
        logger.info(f"Sales model trained. Test R2: {metrics['test_r2']:.4f}")
        logger.info(f"Model expects {len(feature_cols)} features: {feature_cols}")
        
        return metrics
    
    def predict(self, input_data: Union[Dict[str, Any], pd.DataFrame]) -> float:
        """Make sales prediction with detailed debugging"""
        if not self.is_trained:
            raise ValueError("Model not trained yet")
        
        logger.info(f"Prediction input: {input_data}")
        logger.info(f"Expected features: {self.feature_columns}")
        
        # Handle both DataFrame and dictionary input
        if isinstance(input_data, pd.DataFrame):
            input_df = input_data.copy()
        else:
            # Convert dictionary input to DataFrame
            input_df = pd.DataFrame([input_data])
        
        logger.info(f"Input DataFrame columns: {input_df.columns.tolist()}")
        logger.info(f"Input DataFrame shape: {input_df.shape}")
        logger.info(f"Input DataFrame values:\n{input_df}")
        
        # Create a new DataFrame with all required features initialized to 0
        prediction_df = pd.DataFrame(0, index=[0], columns=self.feature_columns)
        
        # Fill in the values we have
        for col in input_df.columns:
            if col in prediction_df.columns:
                prediction_df[col] = input_df[col].iloc[0]
                logger.info(f"Set {col} = {input_df[col].iloc[0]}")
            else:
                logger.warning(f"Column {col} not in expected features")
        
        logger.info(f"Final prediction DataFrame:\n{prediction_df}")
        
        try:
            prediction = self.model.predict(prediction_df)
            logger.info(f"Prediction successful: {prediction[0]}")
            return float(prediction[0])
        except Exception as e:
            logger.error(f"Prediction failed: {str(e)}")
            logger.error(f"DataFrame dtypes: {prediction_df.dtypes}")
            raise ValueError(f"Prediction error: {str(e)}")
    
    def get_feature_names(self) -> list:
        """Get the list of feature names used by the model"""
        return self.feature_columns.copy()
    
    def get_state_columns(self) -> list:
        """Get the list of state columns from training"""
        return self.state_columns.copy()
    
    def save_model(self, filepath: str):
        """Save trained model"""
        if self.is_trained:
            model_data = {
                'model': self.model,
                'feature_columns': self.feature_columns,
                'state_columns': self.state_columns
            }
            joblib.dump(model_data, filepath)
            logger.info(f"Model saved to {filepath}")
        else:
            raise ValueError("Cannot save untrained model")
    
    def load_model(self, filepath: str):
        """Load trained model"""
        try:
            model_data = joblib.load(filepath)
            self.model = model_data['model']
            self.feature_columns = model_data['feature_columns']
            self.state_columns = model_data.get('state_columns', [])
            self.is_trained = True
            logger.info(f"Model loaded from {filepath}")
            logger.info(f"Loaded feature columns: {self.feature_columns}")
            logger.info(f"Loaded state columns: {self.state_columns}")
        except Exception as e:
            logger.error(f"Failed to load model from {filepath}: {str(e)}")
            raise