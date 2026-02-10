import { HouseFeatures, ModelCoefficients, FeatureInfo } from '../types';

export const modelCoefficients: ModelCoefficients = {
  MedInc: 0.8298,
  HouseAge: 0.1156,
  AveRooms: -0.2650,
  AveBedrms: 0.3062,
  Population: -0.0036,
  AveOccup: -0.0391,
  Latitude: -0.8698,
  Longitude: -0.8645,
  RoomsPerHousehold: -0.0363,
  BedroomsPerRoom: -0.0463,
  PopulationPerHousehold: 0.0072,
};

export const intercept = 2.0686;

export const scalerParams = {
  mean: {
    MedInc: 3.8707,
    HouseAge: 28.6395,
    AveRooms: 5.4289,
    AveBedrms: 1.0966,
    Population: 1425.4767,
    AveOccup: 3.0705,
    Latitude: 35.6319,
    Longitude: -119.5697,
    RoomsPerHousehold: 5.4289,
    BedroomsPerRoom: 0.2124,
    PopulationPerHousehold: 464.4493,
  },
  scale: {
    MedInc: 1.8998,
    HouseAge: 12.5856,
    AveRooms: 2.4741,
    AveBedrms: 0.4734,
    Population: 1132.4621,
    AveOccup: 10.3863,
    Latitude: 2.1359,
    Longitude: 2.0035,
    RoomsPerHousehold: 2.4741,
    BedroomsPerRoom: 0.0573,
    PopulationPerHousehold: 375.7208,
  },
};

export const featureDescriptions: FeatureInfo[] = [
  {
    name: 'MedInc',
    description: 'Median Income',
    min: 0.5,
    max: 15,
    default: 3.5,
  },
  {
    name: 'HouseAge',
    description: 'House Age (years)',
    min: 1,
    max: 52,
    default: 25,
  },
  {
    name: 'AveRooms',
    description: 'Average Rooms per Household',
    min: 1,
    max: 20,
    default: 5.5,
  },
  {
    name: 'AveBedrms',
    description: 'Average Bedrooms per Household',
    min: 0.5,
    max: 10,
    default: 1.2,
  },
  {
    name: 'Population',
    description: 'Block Population',
    min: 3,
    max: 10000,
    default: 1500,
  },
  {
    name: 'AveOccup',
    description: 'Average Household Members',
    min: 1,
    max: 20,
    default: 3,
  },
  {
    name: 'Latitude',
    description: 'Latitude',
    min: 32,
    max: 42,
    default: 34,
  },
  {
    name: 'Longitude',
    description: 'Longitude',
    min: -124,
    max: -114,
    default: -118,
  },
];

export function standardScale(
  value: number,
  mean: number,
  scale: number
): number {
  return (value - mean) / scale;
}

export function predictHousePrice(features: HouseFeatures): number {
  const roomsPerHousehold = features.AveRooms;
  const bedroomsPerRoom = features.AveBedrms / features.AveRooms;
  const populationPerHousehold = features.Population / features.AveOccup;

  const scaledFeatures = {
    MedInc: standardScale(features.MedInc, scalerParams.mean.MedInc, scalerParams.scale.MedInc),
    HouseAge: standardScale(features.HouseAge, scalerParams.mean.HouseAge, scalerParams.scale.HouseAge),
    AveRooms: standardScale(features.AveRooms, scalerParams.mean.AveRooms, scalerParams.scale.AveRooms),
    AveBedrms: standardScale(features.AveBedrms, scalerParams.mean.AveBedrms, scalerParams.scale.AveBedrms),
    Population: standardScale(features.Population, scalerParams.mean.Population, scalerParams.scale.Population),
    AveOccup: standardScale(features.AveOccup, scalerParams.mean.AveOccup, scalerParams.scale.AveOccup),
    Latitude: standardScale(features.Latitude, scalerParams.mean.Latitude, scalerParams.scale.Latitude),
    Longitude: standardScale(features.Longitude, scalerParams.mean.Longitude, scalerParams.scale.Longitude),
    RoomsPerHousehold: standardScale(roomsPerHousehold, scalerParams.mean.RoomsPerHousehold, scalerParams.scale.RoomsPerHousehold),
    BedroomsPerRoom: standardScale(bedroomsPerRoom, scalerParams.mean.BedroomsPerRoom, scalerParams.scale.BedroomsPerRoom),
    PopulationPerHousehold: standardScale(populationPerHousehold, scalerParams.mean.PopulationPerHousehold, scalerParams.scale.PopulationPerHousehold),
  };

  let prediction = intercept;
  for (const [feature, coefficient] of Object.entries(modelCoefficients)) {
    prediction += coefficient * scaledFeatures[feature as keyof typeof scaledFeatures];
  }

  return prediction;
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price * 100000);
}
