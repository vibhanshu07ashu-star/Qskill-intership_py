import joblib
import json
import numpy as np

print("=" * 60)
print("EXPORTING MODEL TO FRONTEND")
print("=" * 60)

print("\n1. Loading trained model and scaler...")
model = joblib.load('model/linear_regression_model.pkl')
scaler = joblib.load('model/scaler.pkl')

with open('model/model_info.json', 'r') as f:
    model_info = json.load(f)

print("   ✓ Model and scaler loaded")

print("\n2. Extracting model parameters...")

coefficients = {}
for feature, coef in zip(model_info['features'], model.coef_):
    coefficients[feature] = round(float(coef), 4)

print("\n3. Extracting scaler parameters...")

feature_names = model_info['features']
scaler_mean = {}
scaler_scale = {}

for i, feature in enumerate(feature_names):
    scaler_mean[feature] = round(float(scaler.mean_[i]), 4)
    scaler_scale[feature] = round(float(scaler.scale_[i]), 4)

print("\n4. Generating TypeScript/JavaScript code...")

typescript_code = f"""// Auto-generated from trained model
// Do not edit manually - run export_model_to_frontend.py to regenerate

export const modelCoefficients = {json.dumps(coefficients, indent=2)};

export const intercept = {round(float(model.intercept_), 4)};

export const scalerParams = {{
  mean: {json.dumps(scaler_mean, indent=4)},
  scale: {json.dumps(scaler_scale, indent=4)},
}};

// Model Performance Metrics
export const modelMetrics = {{
  r2_score: {model_info['performance']['test']['r2_score']},
  rmse: {model_info['performance']['test']['rmse']},
  mae: {model_info['performance']['test']['mae']},
}};
"""

print("\n5. Saving to file...")
output_path = '../src/utils/generatedModelParams.ts'
with open(output_path, 'w') as f:
    f.write(typescript_code)

print(f"   ✓ Saved to: {output_path}")

print("\n6. Model Summary:")
print(f"   - Intercept: {model.intercept_:.4f}")
print(f"   - Number of features: {len(model.coef_)}")
print(f"   - R² Score: {model_info['performance']['test']['r2_score']:.4f}")
print(f"   - RMSE: ${model_info['performance']['test']['rmse'] * 100000:,.2f}")

print("\n7. Top 5 Most Important Features:")
feature_importance = [(feature, abs(coef)) for feature, coef in coefficients.items()]
feature_importance.sort(key=lambda x: x[1], reverse=True)

for i, (feature, importance) in enumerate(feature_importance[:5], 1):
    coef = coefficients[feature]
    direction = "+" if coef > 0 else "-"
    print(f"   {i}. {feature:25s}: {direction}{importance:.4f}")

print("\n" + "=" * 60)
print("EXPORT COMPLETED SUCCESSFULLY!")
print("The frontend can now use these parameters for predictions")
print("=" * 60)

print("\n8. Sample JavaScript prediction code:")
print("""
function predictPrice(features) {
  // Apply scaling
  const scaled = {};
  for (const [key, value] of Object.entries(features)) {
    scaled[key] = (value - scalerParams.mean[key]) / scalerParams.scale[key];
  }

  // Calculate prediction
  let prediction = intercept;
  for (const [feature, coefficient] of Object.entries(modelCoefficients)) {
    prediction += coefficient * scaled[feature];
  }

  return prediction * 100000; // Convert to dollars
}
""")
