import { AlertTriangle, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { ShowroomScene } from './scene/ShowroomScene';
import { ShowroomHeader } from './components/ShowroomHeader';
import { useShowroomFacade } from './hooks/useShowroomFacade';
import { CarDetailsPanel } from '../car-details/CarDetailsPanel';

export function ShowroomPage() {
  const { selectedCar, isDetailsOpen, openDetails, closeDetails } = useShowroomFacade();
  const [showHint, setShowHint] = useState(true);

  if (!selectedCar) {
    return <main className="empty-state">Nenhum carro foi cadastrado no catálogo.</main>;
  }

  return (
    <main className="showroom-page">
      <ShowroomScene car={selectedCar} />

      <ShowroomHeader car={selectedCar} onDetails={openDetails} />

      <section className="hero-copy">
        <p className="eyebrow">THE COLLECTION / {selectedCar.season}</p>
        <h1>{selectedCar.name}</h1>
        <p className="hero-subtitle">{selectedCar.team} <span>—</span> {selectedCar.driver}</p>
      </section>

      <div className="scene-controls">
        {showHint && (
          <button className="interaction-hint" onClick={() => setShowHint(false)}>
            <RotateCcw size={15} /> ARRASTE PARA EXPLORAR
          </button>
        )}
        <div className="bottom-caption">
          <span>MODEL VIEWER</span>
          <span>INTERACTIVE 3D</span>
        </div>
      </div>

      <div className="model-warning" role="note">
        <AlertTriangle size={14} aria-hidden="true" />
        <span>O GLB ainda contém nomes internos de materiais SF25</span>
      </div>

      {isDetailsOpen && <CarDetailsPanel car={selectedCar} onClose={closeDetails} />}
    </main>
  );
}
