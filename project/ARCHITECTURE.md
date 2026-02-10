# Project Architecture

## Overview

This project demonstrates a complete machine learning workflow from data collection to deployment, consisting of two main components:

1. **Python ML Pipeline** - Data processing, model training, and evaluation
2. **React Web Application** - Interactive user interface for predictions

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                     DATA COLLECTION                              │
│  California Housing Dataset (20,640 samples, 8 base features)   │
└─────────────────────┬───────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                     PREPROCESSING                                │
│  • Feature Engineering (3 new features)                          │
│  • Outlier Removal (3 IQR threshold)                            │
│  • Train/Test Split (80/20)                                      │
│  • Standard Scaling                                              │
└─────────────────────┬───────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                     MODEL TRAINING                               │
│  • Algorithm: Linear Regression                                  │
│  • Features: 11 scaled features                                  │
│  • Evaluation: RMSE, MAE, R²                                     │
└─────────────────────┬───────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                     MODEL ARTIFACTS                              │
│  • linear_regression_model.pkl                                   │
│  • scaler.pkl                                                    │
│  • model_info.json                                               │
└─────────────────────┬───────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                     WEB APPLICATION                              │
│  React + TypeScript + Tailwind CSS                              │
│  • Model coefficients embedded in frontend                       │
│  • Client-side predictions (no backend needed)                   │
│  • Interactive forms and visualizations                          │
└─────────────────────────────────────────────────────────────────┘
```

## Component Details

### 1. Data Collection (`1_data_collection.py`)

**Purpose**: Acquire and explore the housing dataset

**Input**: None (downloads from scikit-learn)

**Output**:
- `data/housing_data.csv` - Raw dataset
- `data/metadata.json` - Dataset information

**Key Operations**:
- Loads California Housing dataset
- Displays statistical summaries
- Saves dataset for next stage

### 2. Preprocessing (`2_preprocessing.py`)

**Purpose**: Clean and prepare data for model training

**Input**: `data/housing_data.csv`

**Output**:
- `data/X_train.csv`, `data/X_test.csv` - Feature matrices
- `data/y_train.csv`, `data/y_test.csv` - Target values
- `model/scaler.pkl` - Fitted scaler object
- `data/correlation_heatmap.png` - Visualization
- `data/preprocessing_info.json` - Metadata

**Key Operations**:
```python
# Feature Engineering
RoomsPerHousehold = AveRooms
BedroomsPerRoom = AveBedrms / AveRooms
PopulationPerHousehold = Population / AveOccup

# Outlier Removal
Q1 = df.quantile(0.25)
Q3 = df.quantile(0.75)
IQR = Q3 - Q1
outliers_mask = ~((df < (Q1 - 3 * IQR)) | (df > (Q3 + 3 * IQR))).any(axis=1)

# Scaling
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)
```

### 3. Model Training (`3_train_model.py`)

**Purpose**: Train and evaluate the linear regression model

**Input**:
- `data/X_train.csv`, `data/X_test.csv`
- `data/y_train.csv`, `data/y_test.csv`

**Output**:
- `model/linear_regression_model.pkl` - Trained model
- `model/model_info.json` - Model metadata and performance
- `data/model_evaluation.png` - Performance visualizations

**Key Operations**:
```python
# Training
model = LinearRegression()
model.fit(X_train, y_train)

# Evaluation
y_pred = model.predict(X_test)
rmse = sqrt(mean_squared_error(y_test, y_pred))
mae = mean_absolute_error(y_test, y_pred)
r2 = r2_score(y_test, y_pred)

# Feature Importance (coefficients)
importance = pd.DataFrame({
    'feature': feature_names,
    'coefficient': model.coef_
})
```

### 4. Prediction (`4_predict.py`)

**Purpose**: Make predictions with the trained model

**Input**: User-provided house features

**Output**: Predicted house price

**Key Operations**:
```python
# Load artifacts
model = joblib.load('model/linear_regression_model.pkl')
scaler = joblib.load('model/scaler.pkl')

# Prepare input
input_scaled = scaler.transform(input_df)

# Predict
prediction = model.predict(input_scaled)
```

### 5. React Web Application

**Architecture**:

```
src/
├── components/
│   ├── PredictionForm.tsx       # Input form for house features
│   ├── PredictionResult.tsx     # Display prediction results
│   ├── FeatureImportance.tsx    # Visualize feature coefficients
│   └── ModelInfo.tsx            # Show model statistics
├── types/
│   └── index.ts                 # TypeScript type definitions
├── utils/
│   └── modelUtils.ts            # Prediction logic and model params
└── App.tsx                      # Main application component
```

**Prediction Flow**:

1. User enters house features in `PredictionForm`
2. Form calls `onPredict` handler in `App.tsx`
3. `App.tsx` calls `predictHousePrice()` from `modelUtils.ts`
4. Model coefficients are applied to scaled features
5. Result is displayed in `PredictionResultComponent`

**Model Integration**:

The trained model is integrated into the frontend by embedding the coefficients:

```typescript
// src/utils/modelUtils.ts
export const modelCoefficients = {
  MedInc: 0.8298,
  HouseAge: 0.1156,
  // ... other coefficients
};

export const intercept = 2.0686;

export function predictHousePrice(features: HouseFeatures): number {
  // Scale features
  const scaled = scaleFeatures(features);

  // Apply linear model: y = intercept + Σ(coefficient_i × feature_i)
  let prediction = intercept;
  for (const [feature, coefficient] of Object.entries(modelCoefficients)) {
    prediction += coefficient * scaled[feature];
  }

  return prediction; // Returns price in $100k units
}
```

## Data Flow

### Training Phase (Python)

```
Raw Data → Preprocessing → Feature Engineering → Scaling → Model Training → Model Artifacts
```

### Prediction Phase (Web App)

```
User Input → Feature Engineering → Scaling → Model Application → Price Display
```

## Key Design Decisions

### 1. Client-Side Predictions

**Decision**: Embed model coefficients in frontend instead of creating a backend API

**Rationale**:
- Simpler deployment (static site)
- Instant predictions (no network latency)
- Lower infrastructure costs
- Linear regression is lightweight enough for client-side

**Trade-offs**:
- Model updates require redeployment
- Not suitable for complex models
- Model is visible to users (not an issue for this use case)

### 2. Standard Scaling

**Decision**: Use StandardScaler instead of MinMaxScaler

**Rationale**:
- Better for features with outliers
- Preserves information about outliers
- More robust for linear regression

### 3. Feature Engineering

**Decision**: Create derived features from existing ones

**Rationale**:
- Captures relationships between features
- Improves model interpretability
- Reduces multicollinearity

### 4. 80/20 Train-Test Split

**Decision**: Use 80% data for training, 20% for testing

**Rationale**:
- Standard practice for datasets of this size
- Provides reliable performance estimates
- Enough data for both training and validation

## Performance Considerations

### Python Pipeline
- **Runtime**: ~2 minutes for complete pipeline
- **Memory**: ~200MB peak usage
- **Storage**: ~50MB for all artifacts

### Web Application
- **Bundle Size**: ~161KB JavaScript, ~14KB CSS
- **Initial Load**: <1 second on modern browsers
- **Prediction Time**: <10ms per prediction

## Security Considerations

### Python Pipeline
- Input validation in prediction script
- No external API calls (except dataset download)
- All data processing is local

### Web Application
- Client-side only (no sensitive data exposure)
- Input validation on all form fields
- No data persistence (privacy-friendly)

## Extensibility

### Adding New Features
1. Update preprocessing script to create new features
2. Retrain model with new features
3. Update `modelUtils.ts` with new coefficients
4. Add form fields in `PredictionForm.tsx`

### Using Different Models
1. Replace `LinearRegression()` in training script
2. Adjust evaluation metrics as needed
3. For complex models, consider backend API instead of client-side

### Different Datasets
1. Modify data collection script to load new dataset
2. Update feature descriptions in preprocessing
3. Adjust feature engineering as needed
4. Update frontend form fields and labels

## Monitoring and Maintenance

### Model Performance
- Track prediction errors over time
- Collect user feedback
- Periodically retrain with new data

### Code Quality
- Python: Follow PEP 8 style guide
- TypeScript: Strict mode enabled
- Both: Comprehensive error handling

## Deployment Options

### Python Pipeline
- Run locally for model training
- Can be automated with CI/CD
- Consider containerization with Docker

### Web Application
- Static site hosting (Netlify, Vercel, GitHub Pages)
- CDN for global distribution
- Can integrate with backend if needed

## Future Enhancements

1. **Model Improvements**
   - Try ensemble methods (Random Forest, Gradient Boosting)
   - Implement cross-validation
   - Feature selection techniques

2. **Application Features**
   - Historical prediction tracking
   - Batch predictions (CSV upload)
   - Comparison with market prices
   - Map visualization of predictions

3. **Technical Enhancements**
   - Backend API for complex models
   - User authentication for saved predictions
   - Real-time model retraining
   - A/B testing different models

## Conclusion

This architecture provides a solid foundation for a machine learning application, demonstrating best practices in both data science and web development. The separation of concerns between the ML pipeline and the web application makes the system maintainable and extensible.
