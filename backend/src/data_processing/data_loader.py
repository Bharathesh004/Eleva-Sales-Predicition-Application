import pandas as pd
import os
from typing import Dict, Optional
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class DataLoader:
    def __init__(self, data_path: str):
        self.data_path = data_path
        self.tables = {}
    
    def load_all_tables(self) -> Dict[str, pd.DataFrame]:
        """Load all CSV files from the dataset"""
        file_mappings = {
            'customers': 'olist_customers_dataset.csv',
            'orders': 'olist_orders_dataset.csv',
            'order_items': 'olist_order_items_dataset.csv',
            'products': 'olist_products_dataset.csv',
            'sellers': 'olist_sellers_dataset.csv',
            'payments': 'olist_order_payments_dataset.csv',
            'reviews': 'olist_order_reviews_dataset.csv',
            'geolocation': 'olist_geolocation_dataset.csv'
        }
        
        for table_name, filename in file_mappings.items():
            filepath = os.path.join(self.data_path, filename)
            try:
                self.tables[table_name] = pd.read_csv(filepath)
                logger.info(f"Loaded {table_name}: {self.tables[table_name].shape}")
            except FileNotFoundError:
                logger.error(f"File not found: {filepath}")
                continue
        
        return self.tables
    
    def get_table(self, table_name: str) -> Optional[pd.DataFrame]:
        """Get specific table"""
        return self.tables.get(table_name)
    
    def validate_data(self) -> Dict[str, bool]:
        """Validate loaded data"""
        validation_results = {}
        
        for table_name, df in self.tables.items():
            validation_results[table_name] = {
                'loaded': df is not None,
                'not_empty': len(df) > 0 if df is not None else False,
                'shape': df.shape if df is not None else None
            }
        
        return validation_results