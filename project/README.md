# House Price Predictor

A comprehensive machine learning application for predicting house prices using Linear Regression. The project includes a complete Python ML pipeline and an interactive React web interface.

## Project Overview

This application demonstrates end-to-end machine learning workflow:
- **Data Collection**: California Housing dataset (20,640 samples)
- **Preprocessing**: Feature engineering, outlier removal, scaling
- **Model Training**: Linear Regression with scikit-learn
- **Web Interface**: Interactive React app for real-time predictions

## Model Performance

- **R² Score**: 0.6006 (test set)
- **RMSE**: $73,228
- **MAE**: $49,439
- **Features**: 11 engineered features

## Project Structure

```
├── ml-backend/              # Python machine learning pipeline
│   ├── 1_data_collection.py
│   ├── 2_preprocessing.py
│   ├── 3_train_model.py
│   ├── 4_predict.py
│   ├── requirements.txt
│   ├── data/                # Generated datasets and visualizations
│   └── model/               # Trained model and scaler
│
├── src/                     # React frontend
│   ├── components/          # React components
│   ├── types/               # TypeScript type definitions
│   ├── utils/               # Model utilities and prediction logic
│   └── App.tsx              # Main application
│
└── README.md
```

## Getting Started

### Python ML Pipeline

1. **Install Python dependencies**:
   ```bash
   cd ml-backend
   pip install -r requirements.txt
   ```

2. **Run the ML pipeline** (in order):
   ```bash
   python 1_data_collection.py    # Download dataset
   python 2_preprocessing.py      # Clean and prepare data
   python 3_train_model.py        # Train the model
   python 4_predict.py            # Test predictions
   ```

3. **Generated outputs**:
   - `data/housing_data.csv` - Raw dataset
   - `data/X_train.csv`, `data/X_test.csv` - Preprocessed data
   - `data/correlation_heatmap.png` - Feature correlations
   - `data/model_evaluation.png` - Model performance plots
   - `model/linear_regression_model.pkl` - Trained model
   - `model/scaler.pkl` - Feature scaler
   - `model/model_info.json` - Model metadata

### Web Application

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

## Features

### Machine Learning Pipeline
- California Housing dataset from scikit-learn
- Feature engineering (rooms per household, bedrooms per room, etc.)
- Outlier detection and removal
- Standard scaling for normalization
- Comprehensive visualizations
- Model persistence with joblib

### Web Interface
- Interactive form for inputting house features
- Real-time price predictions
- Feature importance visualization
- Model performance metrics
- Responsive design
- Beautiful UI with Tailwind CSS

## Model Features

The model uses the following features to predict house prices:

1. **MedInc**: Median income in block group
2. **HouseAge**: Median house age in block group
3. **AveRooms**: Average number of rooms per household
4. **AveBedrms**: Average number of bedrooms per household
5. **Population**: Block group population
6. **AveOccup**: Average number of household members
7. **Latitude**: Block group latitude
8. **Longitude**: Block group longitude
9. **RoomsPerHousehold**: Engineered feature
10. **BedroomsPerRoom**: Engineered feature
11. **PopulationPerHousehold**: Engineered feature

## Technologies Used

### Python Stack
- pandas - Data manipulation
- numpy - Numerical computing
- scikit-learn - Machine learning
- matplotlib & seaborn - Visualization
- joblib - Model persistence

### Web Stack
- React 18 - UI framework
- TypeScript - Type safety
- Vite - Build tool
- Tailwind CSS - Styling
- Lucide React - Icons

## How It Works

1. **Data Collection**: The California Housing dataset is loaded from scikit-learn
2. **Preprocessing**: Data is cleaned, outliers removed, and features engineered
3. **Training**: Linear Regression model is trained on 80% of the data
4. **Evaluation**: Model performance is evaluated on 20% test set
5. **Deployment**: Model coefficients are exported to the web app
6. **Prediction**: Users input house features and get instant price predictions

## Model Interpretation

The model learned these key relationships:
- **Positive factors**: Higher median income, newer houses
- **Negative factors**: Higher latitude/longitude (distance from coast), poor room ratios

## Future Improvements

- Add more sophisticated models (Random Forest, Gradient Boosting)
- Implement cross-validation
- Add feature selection techniques
- Deploy as full-stack app with backend API
- Add more datasets from different regions
- Implement real-time model retraining

## License

MIT

## Author

Built with Python, scikit-learn, React, and TypeScript
