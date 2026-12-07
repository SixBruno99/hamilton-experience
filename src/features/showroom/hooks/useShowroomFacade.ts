import { useMemo } from 'react';
import { carCatalog } from '../../../entities/car/catalog';
import { useExperienceStore } from '../../../shared/store/experienceStore';

/**
 * Facade for the showroom UI.
 * Components consume this API instead of coordinating catalog + store themselves.
 */
export function useShowroomFacade() {
  const selectedCarId = useExperienceStore((state) => state.selectedCarId);
  const selectCar = useExperienceStore((state) => state.selectCar);
  const isDetailsOpen = useExperienceStore((state) => state.isDetailsOpen);
  const openDetails = useExperienceStore((state) => state.openDetails);
  const closeDetails = useExperienceStore((state) => state.closeDetails);

  const selectedCar = useMemo(
    () => carCatalog.find((car) => car.id === selectedCarId) ?? carCatalog[0],
    [selectedCarId],
  );

  return {
    cars: carCatalog,
    selectedCar,
    isDetailsOpen,
    selectCar,
    openDetails,
    closeDetails,
  };
}
