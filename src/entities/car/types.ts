export interface CarPresentation {
  /** Initial model scale multiplier. Tune after inspecting the GLB. */
  scale?: number;
  /** Rotation around Y axis in radians. */
  rotationY?: number;
  /** Vertical offset for the model. */
  positionY?: number;
  /** Camera target height. */
  cameraTargetY?: number;
}

export interface CarDefinition {
  id: string;
  name: string;
  season: number;
  team: string;
  driver: string;
  /** Public URL path, e.g. /models/car.glb */
  modelPath: string;
  description: string;
  accentColor: string;
  presentation: CarPresentation;
}
