import { Disc3, Info } from 'lucide-react';
import type { CarDefinition } from '../../../entities/car/types';

interface ShowroomHeaderProps {
  car: CarDefinition;
  onDetails: () => void;
}

export function ShowroomHeader({ car, onDetails }: ShowroomHeaderProps) {
  return (
    <header className="showroom-header">
      <a className="wordmark" href="/" aria-label="Hamilton Beyond the Grid">
        <span className="wordmark-mark">44</span>
        <span className="wordmark-copy">
          <strong>BEYOND THE GRID</strong>
          <small>A LEWIS HAMILTON COLLECTION</small>
        </span>
      </a>

      <div className="header-meta">
        <span className="status"><i /> 3D EXPERIENCE</span>
        <button className="icon-button" onClick={onDetails} aria-label="Informações do carro">
          <Info size={18} />
        </button>
      </div>

      <div className="sr-only"><Disc3 aria-hidden="true" /> {car.name}</div>
    </header>
  );
}
