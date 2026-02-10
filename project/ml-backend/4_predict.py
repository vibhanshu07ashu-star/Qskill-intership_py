import pandas as pd
import numpy as np
import joblib
import json

print("=" * 60)
print("HOUSE PRICE PREDICTION - MAKING PREDICTIONS")
print("=" * 60)

print("\n1. Loading trained model and scaler...")
model = joblib.load('model/linear_regression_model.pkl')
scaler = joblib.load('model/scaler.pkl')
print("   ✓ Model and scaler loaded successfully")

with open('model/model_info.json', 'r') as f:
    model_info = json.load(f)

print("\n2. Model Information:")
print(f"   - Model Type: {model_info['model_type']}")
print(f"   - Number of Features: {model_info['n_features']}")
print(f"   - Test R² Score: {model_info['performance']['test']['r2_score']:.4f}")
print(f"   - Test RMSE: ${model_info['performance']['test']['rmse'] * 100000:.2f}")

print("\n3. Required Features:")
for i, feature in enumerate(model_info['features'], 1):
    print(f"   {i:2d}. {feature}")

print("\n4. Example Prediction:")
print("\n   Sample House Characteristics:")

sample_data = {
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
}

sample_df = pd.DataFrame(sample_data)

for feature, value in sample_data.items():
    print(f"     {feature:25s}: {value[0]}")

sample_scaled = scaler.transform(sample_df)
predicted_price = model.predict(sample_scaled)[0]

print(f"\n   Predicted House Price: ${predicted_price * 100000:,.2f}")
print(f"   Predicted House Price: ${predicted_price:.2f} (in $100k)")

print("\n5. Interactive Prediction Mode")
print("   " + "-" * 56)

def make_prediction():
    try:
        print("\n   Enter house characteristics:")

        inputs = {}
        defaults = {
            'MedInc': 3.5,
            'HouseAge': 25.0,
            'AveRooms': 5.5,
            'AveBedrms': 1.2,
            'Population': 1500.0,
            'AveOccup': 3.0,
            'Latitude': 34.0,
            'Longitude': -118.0
        }

        for feature in ['MedInc', 'HouseAge', 'AveRooms', 'AveBedrms',
                       'Population', 'AveOccup', 'Latitude', 'Longitude']:
            value = input(f"   {feature} (default: {defaults[feature]}): ").strip()
            inputs[feature] = float(value) if value else defaults[feature]

        inputs['RoomsPerHousehold'] = inputs['AveRooms']
        inputs['BedroomsPerRoom'] = inputs['AveBedrms'] / inputs['AveRooms']
        inputs['PopulationPerHousehold'] = inputs['Population'] / inputs['AveOccup']

        input_df = pd.DataFrame([inputs])
        input_scaled = scaler.transform(input_df)
        prediction = model.predict(input_scaled)[0]

        print(f"\n   ✓ Predicted House Price: ${prediction * 100000:,.2f}")
        print(f"   ✓ Predicted House Price: ${prediction:.2f} (in $100k)")

        return True
    except KeyboardInterrupt:
        print("\n\n   Exiting...")
        return False
    except Exception as e:
        print(f"\n   Error: {e}")
        return False

print("\n   Would you like to make a custom prediction?")
print("   (Press Ctrl+C or leave inputs blank to skip)")

if make_prediction():
    while True:
        again = input("\n   Make another prediction? (y/n): ").strip().lower()
        if again == 'y':
            make_prediction()
        else:
            break

print("\n" + "=" * 60)
print("PREDICTION SESSION COMPLETED!")
print("=" * 60)
