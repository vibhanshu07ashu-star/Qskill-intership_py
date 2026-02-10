# Quick Start Guide - House Price Prediction ML Pipeline

## Prerequisites

- Python 3.8 or higher
- pip package manager

## Setup (5 minutes)

### Step 1: Install Dependencies

```bash
cd ml-backend
pip install -r requirements.txt
```

This will install:
- pandas (data manipulation)
- numpy (numerical operations)
- scikit-learn (machine learning)
- matplotlib & seaborn (visualization)
- joblib (model saving)

### Step 2: Run the Complete Pipeline

Execute the scripts in order:

```bash
# Step 1: Download and explore the dataset (30 seconds)
python 1_data_collection.py

# Step 2: Preprocess and engineer features (1 minute)
python 2_preprocessing.py

# Step 3: Train the model (30 seconds)
python 3_train_model.py

# Step 4: Make predictions (interactive)
python 4_predict.py
```

## What Each Script Does

### 1_data_collection.py
- Downloads California Housing dataset
- Displays dataset information
- Saves raw data to `data/housing_data.csv`
- Creates metadata file

**Output**: Console summary + `data/housing_data.csv`

### 2_preprocessing.py
- Cleans data and removes outliers
- Engineers new features:
  - RoomsPerHousehold
  - BedroomsPerRoom
  - PopulationPerHousehold
- Splits into train/test sets (80/20)
- Applies standard scaling
- Creates correlation heatmap

**Output**:
- `data/X_train.csv`, `data/X_test.csv`
- `data/y_train.csv`, `data/y_test.csv`
- `data/correlation_heatmap.png`
- `model/scaler.pkl`

### 3_train_model.py
- Trains Linear Regression model
- Evaluates performance (RMSE, MAE, R²)
- Shows feature importance
- Creates evaluation visualizations:
  - Actual vs Predicted plot
  - Residual plot
  - Residual distribution
  - Feature importance chart

**Output**:
- `model/linear_regression_model.pkl`
- `model/model_info.json`
- `data/model_evaluation.png`
- Console metrics

### 4_predict.py
- Loads trained model
- Makes sample predictions
- Interactive prediction mode
- Shows prediction confidence

**Output**: Interactive console predictions

## Expected Results

After running the pipeline, you should see:

```
Test Set Performance:
  - RMSE: ~$73,000
  - MAE:  ~$49,000
  - R² Score: ~0.60
```

This means the model explains 60% of the variance in house prices with an average error of around $73,000.

## Using the Trained Model

After training, you can use the model in your own Python scripts:

```python
import joblib
import pandas as pd

# Load model and scaler
model = joblib.load('model/linear_regression_model.pkl')
scaler = joblib.load('model/scaler.pkl')

# Create sample data
sample = pd.DataFrame({
    'MedInc': [3.5],
    'HouseAge': [25.0],
    'AveRooms': [5.5],
    'AveBedrms': [1.2],
    'Population': [1500.0],
    'AveOccup': [3.0],
    'Latitude': [34.0],
    'Longitude': [-118.0],
    'RoomsPerHousehold': [5.5],
    'BedroomsPerRoom': [0.218],
    'PopulationPerHousehold': [500.0]
})

# Make prediction
sample_scaled = scaler.transform(sample)
price = model.predict(sample_scaled)[0]
print(f"Predicted Price: ${price * 100000:,.2f}")
```

## Troubleshooting

**Issue**: `ModuleNotFoundError: No module named 'sklearn'`
**Solution**: Run `pip install -r requirements.txt`

**Issue**: Scripts run but no visualizations appear
**Solution**: Plots are saved to the `data/` directory, not displayed

**Issue**: Model performance is different
**Solution**: Normal variation due to random train/test split (random_state=42)

## Next Steps

1. View the generated visualizations in `data/`
2. Examine model coefficients in `model/model_info.json`
3. Try the web interface by running the React app
4. Experiment with different features or preprocessing techniques

## Alternative Dataset

To use a Kaggle dataset instead:

1. Get Kaggle API credentials from https://www.kaggle.com/account
2. Place `kaggle.json` in `~/.kaggle/`
3. Modify `1_data_collection.py` to download from Kaggle

Example:
```python
import kaggle
kaggle.api.dataset_download_files('harlfoxem/housesalesprediction',
                                   path='data/', unzip=True)
```

## Support

For issues or questions:
- Check the main README.md
- Review the Python scripts (they're well-commented)
- Ensure all dependencies are installed correctly
