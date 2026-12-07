import { X } from 'lucide-react';
import type { CarDefinition } from '../../entities/car/types';

interface CarDetailsPanelProps {
  car: CarDefinition;
  onClose: () => void;
}

export function CarDetailsPanel({ car, onClose }: CarDetailsPanelProps) {
  return (
    <aside className="details-panel" aria-label="Informações do carro">
      <button className="icon-button close-button" onClick={onClose} aria-label="Fechar">
        <X size={18} />
      </button>
      <p className="eyebrow">CAR COLLECTION / {car.season}</p>
      <h2>{car.name}</h2>
      <p className="details-description">{car.description}</p>
      <dl className="spec-list">
        <div><dt>PILOTO</dt><dd>{car.driver}</dd></div>
        <div><dt>EQUIPE</dt><dd>{car.team}</dd></div>
        <div><dt>TEMPORADA</dt><dd>{car.season}</dd></div>
      </dl>
      <p className="license-note">
        Dados de identificação provisórios. Confirme o modelo e as informações antes de publicar.
      </p>
    </aside>
  );
}
