import { Info, Database, TrendingUp, Target } from 'lucide-react';

export function ModelInfo() {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 shadow-lg border border-slate-200">
      <div className="flex items-center mb-6">
        <Info className="w-6 h-6 text-slate-600 mr-3" />
        <h3 className="text-xl font-bold text-gray-800">Model Information</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center mb-2">
            <Database className="w-5 h-5 text-blue-600 mr-2" />
            <h4 className="font-semibold text-gray-800">Dataset</h4>
          </div>
          <p className="text-sm text-gray-600">California Housing Dataset</p>
          <p className="text-xs text-gray-500 mt-1">20,640 samples</p>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center mb-2">
            <TrendingUp className="w-5 h-5 text-green-600 mr-2" />
            <h4 className="font-semibold text-gray-800">Model Type</h4>
          </div>
          <p className="text-sm text-gray-600">Linear Regression</p>
          <p className="text-xs text-gray-500 mt-1">Scikit-learn</p>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center mb-2">
            <Target className="w-5 h-5 text-indigo-600 mr-2" />
            <h4 className="font-semibold text-gray-800">R² Score</h4>
          </div>
          <p className="text-sm text-gray-600">0.6006 (Test Set)</p>
          <p className="text-xs text-gray-500 mt-1">60% variance explained</p>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center mb-2">
            <Target className="w-5 h-5 text-orange-600 mr-2" />
            <h4 className="font-semibold text-gray-800">RMSE</h4>
          </div>
          <p className="text-sm text-gray-600">$73,228</p>
          <p className="text-xs text-gray-500 mt-1">Mean prediction error</p>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 shadow-sm">
        <h4 className="font-semibold text-gray-800 mb-2">Features Used</h4>
        <div className="flex flex-wrap gap-2">
          {[
            'Median Income',
            'House Age',
            'Average Rooms',
            'Average Bedrooms',
            'Population',
            'Occupancy',
            'Latitude',
            'Longitude',
          ].map((feature) => (
            <span
              key={feature}
              className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full"
            >
              {feature}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-xs text-gray-700 leading-relaxed">
          This model was trained on California housing data from 1990. It uses
          linear regression to predict median house values based on demographic
          and geographic features. The model performs best for typical housing
          scenarios within the training data range.
        </p>
      </div>
    </div>
  );
}
