# House Price Prediction - ML Backend

This directory contains Python scripts for the machine learning pipeline.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. For Kaggle dataset download, set up your Kaggle API credentials:
   - Go to https://www.kaggle.com/account
   - Create API token (downloads kaggle.json)
   - Place it in `~/.kaggle/kaggle.json`

## Usage

Run the scripts in order:

```bash
# 1. Download and explore data
python 1_data_collection.py

# 2. Preprocess the data
python 2_preprocessing.py

# 3. Train the model
python 3_train_model.py

# 4. Test predictions
python 4_predict.py
```

## Files

- `1_data_collection.py` - Downloads housing dataset from Kaggle
- `2_preprocessing.py` - Cleans and prepares data for training
- `3_train_model.py` - Trains linear regression model and evaluates performance
- `4_predict.py` - Makes predictions with the trained model
- `model/` - Directory containing trained model and scaler
- `data/` - Directory containing datasets
