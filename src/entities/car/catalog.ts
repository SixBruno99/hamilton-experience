import type { CarDefinition } from './types';

/**
 * Single source of truth for the car collection.
 */
export const carCatalog: CarDefinition[] = [
  {
    id: 'hamilton-car-model',
    name: 'Ferrari SF-26',
    season: 2026,
    team: 'Ferrari',
    driver: 'Lewis Hamilton',
    modelPath: '/models/f1_2026_sf26_quality.glb',
    description: 'Carro da Ferrari para a temporada 2026, associado a Lewis Hamilton.',
    accentColor: '#d71920',
    presentation: {
      scale: 1,
      rotationY: Math.PI,
      positionY: 0,
      cameraTargetY: 0.7,
    },
  },
];

export const defaultCarId = carCatalog[0]?.id ?? '';
