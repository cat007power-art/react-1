import { memo } from "react";
import type { ICar } from "../models/ICar";

interface CarItemProps {
    car: ICar;
    onSelect: (id: number) => void;
}
// відображення однієї машини
export const CarItem = memo(({ car, onSelect }: CarItemProps) => {
    console.log("Render CarItem:", car.brand);
    return (
        <div onClick={() => onSelect(car.id)}>
            {car.brand} - {car.year}
        </div>
    );
});
