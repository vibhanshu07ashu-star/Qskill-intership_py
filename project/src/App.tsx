import { useState } from 'react';
import { Home, Github } from 'lucide-react';
import { PredictionForm } from './components/PredictionForm';
import { PredictionResultComponent } from './components/PredictionResult';
import { FeatureImportance } from './components/FeatureImportance';
import { ModelInfo } from './components/ModelInfo';
import { HouseFeatures, PredictionResult } from './types';
import { predictHousePrice } from './utils/modelUtils';

function App() {
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = (features: HouseFeatures) => {
    setIsLoading(true);

    setTimeout(() => {
      const predictedPrice = predictHousePrice(features);
      const result: PredictionResult = {
        predictedPrice,
        confidence: 'Medium',
        features,
      };
      setPrediction(result);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Home className="w-12 h-12 text-blue-600 mr-4" />
            <h1 className="text-5xl font-bold text-gray-800">
              House Price Predictor
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Machine learning powered house price prediction using Linear
            Regression trained on California housing data
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <Github className="w-5 h-5 text-gray-500" />
            <span className="text-sm text-gray-500">
              Built with Python, Scikit-learn & React
            </span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Enter House Details
              </h2>
              <PredictionForm onPredict={handlePredict} isLoading={isLoading} />
            </div>

            <PredictionResultComponent result={prediction} />
          </div>

          <div className="space-y-8">
            <FeatureImportance />
            <ModelInfo />
          </div>
        </div>

        <footer className="mt-12 text-center">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 max-w-4xl mx-auto">
            <h3 className="text-lg font-bold text-gray-800 mb-3">
              About This Project
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              This application demonstrates a complete machine learning pipeline
              for house price prediction. The model was trained using Python and
              scikit-learn on the California Housing dataset, which contains
              information about housing districts in California from the 1990
              census. The linear regression model uses features such as median
              income, house age, average rooms, location coordinates, and
              population density to predict median house values. The model
              achieved an R² score of 0.60 on the test set, meaning it explains
              60% of the variance in house prices.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
