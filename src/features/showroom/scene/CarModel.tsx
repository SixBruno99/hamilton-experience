import { useCallback, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { KTX2Loader } from 'three-stdlib';
import type { CarDefinition } from '../../../entities/car/types';

const BASIS_TRANSCODER_PATH = '/basis/';
type UseGLTFExtendLoader = NonNullable<Parameters<typeof useGLTF>[3]>;

interface CarModelProps {
  car: CarDefinition;
}

function LoadedCar({ car }: CarModelProps) {
  const renderer = useThree((state) => state.gl);
  const ktx2Loader = useMemo(
    () => new KTX2Loader().setTranscoderPath(BASIS_TRANSCODER_PATH).detectSupport(renderer),
    [renderer],
  );
  const extendLoader = useCallback<UseGLTFExtendLoader>(
    (loader) => {
      loader.setKTX2Loader(ktx2Loader);
    },
    [ktx2Loader],
  );

  // Drei's third useGLTF argument explicitly enables its MeshoptDecoder.
  const gltf = useGLTF(car.modelPath, true, true, extendLoader);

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
  return <LoadedCar car={car} />;
}
