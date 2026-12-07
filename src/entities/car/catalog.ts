import type { CarDefinition } from './types';

/**
 * Single source of truth for the car collection.
 * Verify the model's actual season/team before publishing this metadata.
 */
export const carCatalog: CarDefinition[] = [
  {
    id: 'hamilton-car-model',
    name: 'Ferrari — modelo a identificar',
    season: 2026,
    team: 'Ferrari',
    driver: 'Lewis Hamilton',
    modelPath: '/models/f1_2026_sf26.glbb',
    description:
      'Modelo 3D inicial da coleção. Confirme a identidade exata do carro e ajuste o nome do arquivo antes da publicação.',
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
