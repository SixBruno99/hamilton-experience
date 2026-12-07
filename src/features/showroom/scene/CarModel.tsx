import { Suspense } from 'react';
import { useGLTF } from '@react-three/drei';
import type { CarDefinition } from '../../../entities/car/types';

interface CarModelProps {
  car: CarDefinition;
}

function LoadedCar({ car }: CarModelProps) {
  const gltf = useGLTF(car.modelPath);

  return (
    <primitive
      object={gltf.scene}
      scale={car.presentation.scale ?? 1}
      position={[0, car.presentation.positionY ?? 0, 0]}
      rotation={[0, car.presentation.rotationY ?? 0, 0]}
    />
  );
}

export function CarModel({ car }: CarModelProps) {
  return (
    <Suspense fallback={null}>
      <LoadedCar car={car} />
    </Suspense>
  );
}

useGLTF.preload('/models/f1_2026_sf26.glb');
