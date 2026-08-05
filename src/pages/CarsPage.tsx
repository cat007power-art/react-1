import { useState, useCallback, useMemo } from "react";
import { CarItem } from "../components/CarItem";
import type { ICar } from "../models/ICar";

export const CarsPage = () => {
    const [cars] = useState<ICar[]>([
        { id: 1, brand: "BMW", year: 2020 },
        { id: 2, brand: "Audi", year: 2021 },
    ]);
    const [selectedId, setSelectedId] = useState<number | null>(null);

    // useCallback запам’ятовує функцію
    const handleSelect = useCallback((id: number) => {
        setSelectedId(id);
    }, []);

    // useMemo запам’ятовує результат обчислення
    const selectedCar = useMemo(
        () => cars.find((c) => c.id === selectedId),
        [cars, selectedId]
    );

    return (
        <div>
            <h2>Cars</h2>
            {cars.map((car) => (
                <CarItem key={car.id} car={car} onSelect={handleSelect} />
            ))}
            {selectedCar && <p>Selected: {selectedCar.brand}</p>}
        </div>
    );
};
