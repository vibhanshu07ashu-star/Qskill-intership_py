import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import matplotlib.pyplot as plt
import seaborn as sns
import json

print("=" * 60)
print("HOUSE PRICE PREDICTION - DATA PREPROCESSING")
print("=" * 60)

print("\n1. Loading dataset...")
df = pd.read_csv('data/housing_data.csv')
print(f"   ✓ Loaded {df.shape[0]} samples with {df.shape[1]} columns")

print("\n2. Checking data quality...")
print(f"   - Missing values: {df.isnull().sum().sum()}")
print(f"   - Duplicate rows: {df.duplicated().sum()}")

if df.duplicated().sum() > 0:
    print("   - Removing duplicates...")
    df = df.drop_duplicates()

print("\n3. Feature Engineering...")

df['RoomsPerHousehold'] = df['AveRooms']
df['BedroomsPerRoom'] = df['AveBedrms'] / df['AveRooms']
df['PopulationPerHousehold'] = df['Population'] / df['AveOccup']

print("   ✓ Created new features:")
print("     - RoomsPerHousehold")
print("     - BedroomsPerRoom")
print("     - PopulationPerHousehold")

print("\n4. Handling outliers...")
Q1 = df.quantile(0.25)
Q3 = df.quantile(0.75)
IQR = Q3 - Q1

outliers_mask = ~((df < (Q1 - 3 * IQR)) | (df > (Q3 + 3 * IQR))).any(axis=1)
df_clean = df[outliers_mask]
print(f"   - Removed {df.shape[0] - df_clean.shape[0]} outlier samples")
print(f"   - Remaining samples: {df_clean.shape[0]}")

print("\n5. Correlation Analysis...")
correlation_matrix = df_clean.corr()
target_correlation = correlation_matrix['MedHouseVal'].sort_values(ascending=False)
print("\n   Features correlation with House Price:")
for feature, corr in target_correlation.items():
    if feature != 'MedHouseVal':
        print(f"     {feature:25s}: {corr:6.3f}")

print("\n6. Creating visualization...")
plt.figure(figsize=(12, 10))
sns.heatmap(correlation_matrix, annot=True, cmap='coolwarm', center=0,
            square=True, linewidths=1, fmt='.2f')
plt.title('Feature Correlation Heatmap', fontsize=16, fontweight='bold')
plt.tight_layout()
plt.savefig('data/correlation_heatmap.png', dpi=300, bbox_inches='tight')
print("   ✓ Saved correlation heatmap to: data/correlation_heatmap.png")

print("\n7. Splitting dataset...")
X = df_clean.drop('MedHouseVal', axis=1)
y = df_clean['MedHouseVal']

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

print(f"   - Training set: {X_train.shape[0]} samples")
print(f"   - Test set: {X_test.shape[0]} samples")

print("\n8. Feature Scaling...")
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

X_train_scaled_df = pd.DataFrame(X_train_scaled, columns=X_train.columns, index=X_train.index)
X_test_scaled_df = pd.DataFrame(X_test_scaled, columns=X_test.columns, index=X_test.index)

print("   ✓ Applied StandardScaler to features")

print("\n9. Saving preprocessed data...")
X_train_scaled_df.to_csv('data/X_train.csv', index=False)
X_test_scaled_df.to_csv('data/X_test.csv', index=False)
y_train.to_csv('data/y_train.csv', index=False)
y_test.to_csv('data/y_test.csv', index=False)

import joblib
joblib.dump(scaler, 'model/scaler.pkl')
print("   ✓ Saved training data to: data/X_train.csv")
print("   ✓ Saved test data to: data/X_test.csv")
print("   ✓ Saved scaler to: model/scaler.pkl")

preprocessing_info = {
    'original_samples': int(df.shape[0]),
    'cleaned_samples': int(df_clean.shape[0]),
    'removed_outliers': int(df.shape[0] - df_clean.shape[0]),
    'features': list(X.columns),
    'train_samples': int(X_train.shape[0]),
    'test_samples': int(X_test.shape[0]),
    'scaling_method': 'StandardScaler',
    'top_correlations': {k: float(v) for k, v in target_correlation.head(6).items()}
}

with open('data/preprocessing_info.json', 'w') as f:
    json.dump(preprocessing_info, f, indent=2)

print("\n" + "=" * 60)
print("PREPROCESSING COMPLETED SUCCESSFULLY!")
print("=" * 60)
