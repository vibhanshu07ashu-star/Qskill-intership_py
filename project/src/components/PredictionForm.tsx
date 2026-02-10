import { useState } from 'react';
import { HouseFeatures } from '../types';
import { featureDescriptions } from '../utils/modelUtils';
import { Calculator } from 'lucide-react';

interface PredictionFormProps {
  onPredict: (features: HouseFeatures) => void;
  isLoading?: boolean;
}

export function PredictionForm({ onPredict, isLoading }: PredictionFormProps) {
  const [features, setFeatures] = useState<HouseFeatures>({
    MedInc: 3.5,
    HouseAge: 25,
    AveRooms: 5.5,
    AveBedrms: 1.2,
    Population: 1500,
    AveOccup: 3,
    Latitude: 34,
    Longitude: -118,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPredict(features);
  };

  const handleInputChange = (field: keyof HouseFeatures, value: string) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue)) {
      setFeatures(prev => ({ ...prev, [field]: numValue }));
    }
  };

  const resetForm = () => {
    setFeatures({
      MedInc: 3.5,
      HouseAge: 25,
      AveRooms: 5.5,
      AveBedrms: 1.2,
      Population: 1500,
      AveOccup: 3,
      Latitude: 34,
      Longitude: -118,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featureDescriptions.map((feature) => (
          <div key={feature.name} className="space-y-2">
            <label
              htmlFor={feature.name}
              className="block text-sm font-medium text-gray-700"
            >
              {feature.description}
            </label>
            <input
              type="number"
              id={feature.name}
              value={features[feature.name as keyof HouseFeatures]}
              onChange={(e) =>
                handleInputChange(
                  feature.name as keyof HouseFeatures,
                  e.target.value
                )
              }
              min={feature.min}
              max={feature.max}
              step="0.1"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              disabled={isLoading}
            />
            <p className="text-xs text-gray-500">
              Range: {feature.min} - {feature.max}
            </p>
          </div>
        ))}
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Calculator className="w-5 h-5" />
          {isLoading ? 'Calculating...' : 'Predict Price'}
        </button>
        <button
          type="button"
          onClick={resetForm}
          disabled={isLoading}
          className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
