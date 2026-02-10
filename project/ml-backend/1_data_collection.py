import pandas as pd
import numpy as np
from sklearn.datasets import fetch_california_housing
import os
import json

os.makedirs('data', exist_ok=True)
os.makedirs('model', exist_ok=True)

print("=" * 60)
print("HOUSE PRICE PREDICTION - DATA COLLECTION")
print("=" * 60)

print("\n1. Loading California Housing Dataset...")
print("   (Alternative to Kaggle, built into scikit-learn)")

housing = fetch_california_housing(as_frame=True)
df = housing.frame

print(f"\n2. Dataset loaded successfully!")
print(f"   - Shape: {df.shape}")
print(f"   - Features: {df.shape[1] - 1}")
print(f"   - Samples: {df.shape[0]}")

print("\n3. Dataset Overview:")
print(df.head())

print("\n4. Feature Descriptions:")
feature_info = {
    'MedInc': 'Median income in block group',
    'HouseAge': 'Median house age in block group',
    'AveRooms': 'Average number of rooms per household',
    'AveBedrms': 'Average number of bedrooms per household',
    'Population': 'Block group population',
    'AveOccup': 'Average number of household members',
    'Latitude': 'Block group latitude',
    'Longitude': 'Block group longitude',
    'MedHouseVal': 'Median house value (target, in $100,000s)'
}

for feature, description in feature_info.items():
    print(f"   - {feature}: {description}")

print("\n5. Statistical Summary:")
print(df.describe())

print("\n6. Checking for missing values:")
missing = df.isnull().sum()
print(missing)
if missing.sum() == 0:
    print("   ✓ No missing values found!")

print("\n7. Saving dataset...")
df.to_csv('data/housing_data.csv', index=False)
print("   ✓ Saved to: data/housing_data.csv")

metadata = {
    'dataset_name': 'California Housing Dataset',
    'source': 'scikit-learn built-in dataset',
    'samples': int(df.shape[0]),
    'features': int(df.shape[1] - 1),
    'target': 'MedHouseVal',
    'feature_names': list(df.columns[:-1]),
    'feature_descriptions': feature_info
}

with open('data/metadata.json', 'w') as f:
    json.dump(metadata, f, indent=2)

print("\n" + "=" * 60)
print("DATA COLLECTION COMPLETED SUCCESSFULLY!")
print("=" * 60)
