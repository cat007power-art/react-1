import { CarList } from "./CarList";
import { CarDetails } from "./CarDetails";

export const CarsPage = () => {
    return (
        <section>
            <h2>Cars</h2>
            <CarList />
            <CarDetails />
        </section>
    );
};

