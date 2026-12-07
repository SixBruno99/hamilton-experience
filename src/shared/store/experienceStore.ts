import { create } from 'zustand';
import { defaultCarId } from '../../entities/car/catalog';

interface ExperienceState {
  selectedCarId: string;
  isDetailsOpen: boolean;
  selectCar: (carId: string) => void;
  openDetails: () => void;
  closeDetails: () => void;
}

export const useExperienceStore = create<ExperienceState>((set) => ({
  selectedCarId: defaultCarId,
  isDetailsOpen: false,
  selectCar: (selectedCarId) => set({ selectedCarId }),
  openDetails: () => set({ isDetailsOpen: true }),
  closeDetails: () => set({ isDetailsOpen: false }),
}));
