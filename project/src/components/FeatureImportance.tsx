import { modelCoefficients } from '../utils/modelUtils';
import { BarChart3 } from 'lucide-react';

export function FeatureImportance() {
  const features = Object.entries(modelCoefficients)
    .map(([name, coefficient]) => ({
      name,
      coefficient,
      absCoefficient: Math.abs(coefficient),
    }))
    .sort((a, b) => b.absCoefficient - a.absCoefficient)
    .slice(0, 8);

  const maxAbs = Math.max(...features.map((f) => f.absCoefficient));

  const getFeatureName = (name: string): string => {
    const nameMap: { [key: string]: string } = {
      MedInc: 'Median Income',
      HouseAge: 'House Age',
      Latitude: 'Latitude',
      Longitude: 'Longitude',
      AveBedrms: 'Avg Bedrooms',
      AveRooms: 'Avg Rooms',
      AveOccup: 'Avg Occupancy',
      Population: 'Population',
      RoomsPerHousehold: 'Rooms/Household',
      BedroomsPerRoom: 'Bedrooms/Room',
      PopulationPerHousehold: 'Pop/Household',
    };
    return nameMap[name] || name;
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
      <div className="flex items-center mb-6">
        <BarChart3 className="w-6 h-6 text-blue-600 mr-3" />
        <h3 className="text-xl font-bold text-gray-800">
          Feature Importance
        </h3>
      </div>

      <p className="text-sm text-gray-600 mb-6">
        The most influential features in predicting house prices. Positive
        coefficients increase price, negative coefficients decrease price.
      </p>

      <div className="space-y-4">
        {features.map((feature, index) => (
          <div key={feature.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                {index + 1}. {getFeatureName(feature.name)}
              </span>
              <span
                className={`text-sm font-semibold ${
                  feature.coefficient > 0 ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {feature.coefficient > 0 ? '+' : ''}
                {feature.coefficient.toFixed(4)}
              </span>
            </div>
            <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`absolute h-full rounded-full ${
                  feature.coefficient > 0
                    ? 'bg-gradient-to-r from-green-400 to-green-600'
                    : 'bg-gradient-to-r from-red-400 to-red-600'
                }`}
                style={{
                  width: `${(feature.absCoefficient / maxAbs) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-green-600 rounded mr-2" />
            <span>Positive Impact</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-gradient-to-r from-red-400 to-red-600 rounded mr-2" />
            <span>Negative Impact</span>
          </div>
        </div>
      </div>
    </div>
  );
}
