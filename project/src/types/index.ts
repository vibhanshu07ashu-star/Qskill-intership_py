export interface HouseFeatures {
  MedInc: number;
  HouseAge: number;
  AveRooms: number;
  AveBedrms: number;
  Population: number;
  AveOccup: number;
  Latitude: number;
  Longitude: number;
}

export interface ModelCoefficients {
  MedInc: number;
  HouseAge: number;
  AveRooms: number;
  AveBedrms: number;
  Population: number;
  AveOccup: number;
  Latitude: number;
  Longitude: number;
  RoomsPerHousehold: number;
  BedroomsPerRoom: number;
  PopulationPerHousehold: number;
}

export interface PredictionResult {
  predictedPrice: number;
  confidence: string;
  features: HouseFeatures;
}

export interface FeatureInfo {
  name: string;
  description: string;
  min: number;
  max: number;
  default: number;
}
