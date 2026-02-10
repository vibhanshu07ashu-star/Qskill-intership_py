import { PredictionResult } from '../types';
import { formatPrice } from '../utils/modelUtils';
import { Home, TrendingUp, CheckCircle } from 'lucide-react';

interface PredictionResultProps {
  result: PredictionResult | null;
}

export function PredictionResultComponent({ result }: PredictionResultProps) {
  if (!result) {
    return (
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8 text-center border-2 border-dashed border-gray-300">
        <Home className="w-16 h-16 mx-auto text-gray-400 mb-4" />
        <p className="text-gray-600 text-lg">
          Enter house details above to get a price prediction
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 border-2 border-blue-200 shadow-lg">
      <div className="flex items-center justify-center mb-6">
        <CheckCircle className="w-12 h-12 text-green-600 mr-3" />
        <h3 className="text-2xl font-bold text-gray-800">
          Prediction Complete
        </h3>
      </div>

      <div className="bg-white rounded-lg p-6 mb-6 shadow-md">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-600 font-medium">Predicted Price:</span>
          <TrendingUp className="w-5 h-5 text-blue-600" />
        </div>
        <p className="text-4xl font-bold text-blue-600">
          {formatPrice(result.predictedPrice)}
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Based on California housing market data
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-gray-600 mb-1">Median Income</p>
          <p className="font-semibold text-gray-800">
            ${result.features.MedInc * 10000}
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-gray-600 mb-1">House Age</p>
          <p className="font-semibold text-gray-800">
            {result.features.HouseAge} years
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-gray-600 mb-1">Average Rooms</p>
          <p className="font-semibold text-gray-800">
            {result.features.AveRooms.toFixed(1)}
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-gray-600 mb-1">Population</p>
          <p className="font-semibold text-gray-800">
            {result.features.Population.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-xs text-gray-600 text-center">
          This prediction is based on a Linear Regression model trained on
          California housing data. The model achieved an R² score of 0.60 on
          test data.
        </p>
      </div>
    </div>
  );
}
