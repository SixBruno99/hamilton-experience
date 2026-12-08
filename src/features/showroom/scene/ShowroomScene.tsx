import { Component, Suspense, useCallback, useState, type ErrorInfo, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useProgress } from '@react-three/drei';
import { AlertTriangle } from 'lucide-react';
import { CarModel } from './CarModel';
import type { CarDefinition } from '../../../entities/car/types';

interface ShowroomSceneProps {
  car: CarDefinition;
}

interface SceneErrorBoundaryProps {
  children: ReactNode;
  modelPath: string;
  onError: () => void;
}

interface SceneErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<SceneErrorBoundaryProps, SceneErrorBoundaryState> {
  state: SceneErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(
      `[Hamilton] Failed to load GLB or initialize its texture/mesh decoders: ${this.props.modelPath}`,
      error,
      errorInfo,
    );
    this.props.onError();
  }

  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

function SceneLoadingState({ hidden }: { hidden: boolean }) {
  const { active, progress } = useProgress();

  if (!active || hidden) return null;

  const safeProgress = Math.max(0, Math.min(progress, 100));

  return (
    <div className="scene-feedback" role="status" aria-live="polite">
      <div className="scene-feedback-content">
        <span className="eyebrow">HAMILTON / BEYOND THE GRID</span>
        <p>CARREGANDO MODELO 3D</p>
        <progress aria-label="Carregando modelo 3D" value={safeProgress} max={100} />
        <span>{Math.round(safeProgress)}%</span>
      </div>
    </div>
  );
}

function SceneErrorState() {
  return (
    <div className="scene-feedback scene-feedback-error" role="alert">
      <div className="scene-feedback-content">
        <AlertTriangle size={20} aria-hidden="true" />
        <strong>Não foi possível carregar o modelo 3D.</strong>
        <p>Verifique o arquivo configurado no catálogo e recarregue a página.</p>
      </div>
    </div>
  );
}

function SceneContent({ car }: ShowroomSceneProps) {
  return (
    <>
      <color attach="background" args={['#090909']} />
      <Suspense fallback={null}>
        <Stage
          environment="studio"
          intensity={0.7}
          shadows={{ type: 'contact', opacity: 0.45, blur: 2.5 }}
          adjustCamera={1.25}
        >
          <CarModel car={car} />
        </Stage>
      </Suspense>
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.06}
        maxPolarAngle={Math.PI / 2}
      />
    </>
  );
}

export function ShowroomScene({ car }: ShowroomSceneProps) {
  const [failedModelPath, setFailedModelPath] = useState<string | null>(null);
  const handleSceneError = useCallback(() => setFailedModelPath(car.modelPath), [car.modelPath]);
  const hasSceneError = failedModelPath === car.modelPath;

  return (
    <div className="scene-layer">
      <Canvas
        camera={{ position: [6, 3.2, 7], fov: 38, near: 0.1, far: 100 }}
        dpr={[1, 1.5]}
        shadows
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        fallback={
          <div className="scene-feedback scene-feedback-error" role="alert">
            <div className="scene-feedback-content">
              <strong>Este dispositivo não conseguiu iniciar a visualização 3D.</strong>
              <p>Abra a experiência em um navegador com suporte a WebGL.</p>
            </div>
          </div>
        }
      >
        <SceneErrorBoundary
          key={car.modelPath}
          modelPath={car.modelPath}
          onError={handleSceneError}
        >
          <SceneContent car={car} />
        </SceneErrorBoundary>
      </Canvas>
      <SceneLoadingState hidden={hasSceneError} />
      {hasSceneError && <SceneErrorState />}
    </div>
  );
}
