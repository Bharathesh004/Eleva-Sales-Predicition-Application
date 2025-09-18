import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'dev-secret-key'
    DATA_PATH = os.environ.get('DATA_PATH') or './data'
    MODEL_PATH = os.environ.get('MODEL_PATH') or './data/models'
    
    # ML Model configurations
    SALES_MODEL_PATH = os.path.join(MODEL_PATH, 'sales_model.joblib')
    DELIVERY_MODEL_PATH = os.path.join(MODEL_PATH, 'delivery_model.joblib')
    SATISFACTION_MODEL_PATH = os.path.join(MODEL_PATH, 'satisfaction_model.joblib')
    
    # Data file paths
    RAW_DATA_PATH = os.path.join(DATA_PATH, 'raw')
    PROCESSED_DATA_PATH = os.path.join(DATA_PATH, 'processed')