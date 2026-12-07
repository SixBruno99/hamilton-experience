import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls, Stage } from '@react-three/drei';
import { CarModel } from './CarModel';
import type { CarDefinition } from '../../../entities/car/types';

interface ShowroomSceneProps {
  car: CarDefinition;
}

function SceneContent({ car }: ShowroomSceneProps) {
  return (
    <>
      <color attach="background" args={['#090909']} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[5, 8, 5]} intensity={2.2} castShadow />
      <spotLight position={[-5, 5, -4]} intensity={45} angle={0.45} penumbra={0.8} />
      <Suspense fallback={null}>
        <Stage
          environment="city"
          intensity={0.55}
          shadows={{ type: 'contact', opacity: 0.45, blur: 2.5 }}
          adjustCamera={1.5}
        >
          <CarModel car={car} />
        </Stage>
        <Environment preset="studio" />
      </Suspense>
      <ContactShadows position={[0, -0.05, 0]} opacity={0.4} scale={14} blur={2.5} far={4} />
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.06}
        minDistance={3}
        maxDistance={13}
        maxPolarAngle={Math.PI / 2}
      />
    </>
  );
}

export function ShowroomScene({ car }: ShowroomSceneProps) {
  return (
    <Canvas
      camera={{ position: [6, 3.2, 7], fov: 38, near: 0.1, far: 100 }}
      dpr={[1, 1.75]}
      shadows
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <SceneContent car={car} />
    </Canvas>
  );
}
