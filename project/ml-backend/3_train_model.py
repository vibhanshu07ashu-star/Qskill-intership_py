import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score, mean_absolute_error
import matplotlib.pyplot as plt
import seaborn as sns
import joblib
import json

print("=" * 60)
print("HOUSE PRICE PREDICTION - MODEL TRAINING")
print("=" * 60)

print("\n1. Loading preprocessed data...")
X_train = pd.read_csv('data/X_train.csv')
X_test = pd.read_csv('data/X_test.csv')
y_train = pd.read_csv('data/y_train.csv').values.ravel()
y_test = pd.read_csv('data/y_test.csv').values.ravel()

print(f"   ✓ Training set: {X_train.shape[0]} samples, {X_train.shape[1]} features")
print(f"   ✓ Test set: {X_test.shape[0]} samples")

print("\n2. Training Linear Regression Model...")
model = LinearRegression()
model.fit(X_train, y_train)
print("   ✓ Model training completed!")

print("\n3. Model Coefficients:")
feature_importance = pd.DataFrame({
    'Feature': X_train.columns,
    'Coefficient': model.coef_
}).sort_values('Coefficient', key=abs, ascending=False)

print("\n   Feature Importance (absolute coefficient values):")
for idx, row in feature_importance.iterrows():
    print(f"     {row['Feature']:25s}: {row['Coefficient']:8.4f}")

print(f"\n   Intercept: {model.intercept_:.4f}")

print("\n4. Making Predictions...")
y_train_pred = model.predict(X_train)
y_test_pred = model.predict(X_test)
print("   ✓ Predictions completed")

print("\n5. Model Evaluation:")

train_rmse = np.sqrt(mean_squared_error(y_train, y_train_pred))
test_rmse = np.sqrt(mean_squared_error(y_test, y_test_pred))
train_mae = mean_absolute_error(y_train, y_train_pred)
test_mae = mean_absolute_error(y_test, y_test_pred)
train_r2 = r2_score(y_train, y_train_pred)
test_r2 = r2_score(y_test, y_test_pred)

print("\n   Training Set Performance:")
print(f"     - RMSE (Root Mean Squared Error): ${train_rmse * 100000:.2f}")
print(f"     - MAE (Mean Absolute Error):      ${train_mae * 100000:.2f}")
print(f"     - R² Score:                        {train_r2:.4f}")

print("\n   Test Set Performance:")
print(f"     - RMSE (Root Mean Squared Error): ${test_rmse * 100000:.2f}")
print(f"     - MAE (Mean Absolute Error):      ${test_mae * 100000:.2f}")
print(f"     - R² Score:                        {test_r2:.4f}")

print("\n6. Creating visualizations...")

fig, axes = plt.subplots(2, 2, figsize=(15, 12))

axes[0, 0].scatter(y_test, y_test_pred, alpha=0.5, s=10)
axes[0, 0].plot([y_test.min(), y_test.max()], [y_test.min(), y_test.max()],
                'r--', lw=2, label='Perfect Prediction')
axes[0, 0].set_xlabel('Actual Price ($100k)', fontsize=12)
axes[0, 0].set_ylabel('Predicted Price ($100k)', fontsize=12)
axes[0, 0].set_title('Actual vs Predicted Prices (Test Set)', fontsize=14, fontweight='bold')
axes[0, 0].legend()
axes[0, 0].grid(True, alpha=0.3)

residuals = y_test - y_test_pred
axes[0, 1].scatter(y_test_pred, residuals, alpha=0.5, s=10)
axes[0, 1].axhline(y=0, color='r', linestyle='--', lw=2)
axes[0, 1].set_xlabel('Predicted Price ($100k)', fontsize=12)
axes[0, 1].set_ylabel('Residuals', fontsize=12)
axes[0, 1].set_title('Residual Plot', fontsize=14, fontweight='bold')
axes[0, 1].grid(True, alpha=0.3)

axes[1, 0].hist(residuals, bins=50, edgecolor='black', alpha=0.7)
axes[1, 0].set_xlabel('Residuals', fontsize=12)
axes[1, 0].set_ylabel('Frequency', fontsize=12)
axes[1, 0].set_title('Distribution of Residuals', fontsize=14, fontweight='bold')
axes[1, 0].axvline(x=0, color='r', linestyle='--', lw=2)
axes[1, 0].grid(True, alpha=0.3)

feature_importance_sorted = feature_importance.head(10)
axes[1, 1].barh(range(len(feature_importance_sorted)),
                feature_importance_sorted['Coefficient'].abs())
axes[1, 1].set_yticks(range(len(feature_importance_sorted)))
axes[1, 1].set_yticklabels(feature_importance_sorted['Feature'])
axes[1, 1].set_xlabel('Absolute Coefficient Value', fontsize=12)
axes[1, 1].set_title('Top 10 Feature Importance', fontsize=14, fontweight='bold')
axes[1, 1].grid(True, alpha=0.3, axis='x')

plt.tight_layout()
plt.savefig('data/model_evaluation.png', dpi=300, bbox_inches='tight')
print("   ✓ Saved evaluation plots to: data/model_evaluation.png")

print("\n7. Saving the trained model...")
joblib.dump(model, 'model/linear_regression_model.pkl')
print("   ✓ Saved model to: model/linear_regression_model.pkl")

model_info = {
    'model_type': 'Linear Regression',
    'features': list(X_train.columns),
    'n_features': int(X_train.shape[1]),
    'intercept': float(model.intercept_),
    'coefficients': {feature: float(coef) for feature, coef in zip(X_train.columns, model.coef_)},
    'performance': {
        'train': {
            'rmse': float(train_rmse),
            'mae': float(train_mae),
            'r2_score': float(train_r2)
        },
        'test': {
            'rmse': float(test_rmse),
            'mae': float(test_mae),
            'r2_score': float(test_r2)
        }
    },
    'feature_importance': feature_importance.to_dict('records')
}

with open('model/model_info.json', 'w') as f:
    json.dump(model_info, f, indent=2)

print("   ✓ Saved model info to: model/model_info.json")

print("\n" + "=" * 60)
print("MODEL TRAINING COMPLETED SUCCESSFULLY!")
print(f"Test R² Score: {test_r2:.4f} (Higher is better, max = 1.0)")
print(f"Test RMSE: ${test_rmse * 100000:.2f}")
print("=" * 60)
