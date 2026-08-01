import axios from "axios";
import type {ICar} from "../models/ICar.ts";

export const axiosInstance = axios.create({
    baseURL: "http://185.69.152.209/carsAPI/v1",
    headers: { "Content-Type": "application/json" },
});

export const getCars = async (): Promise<ICar[]> => {
    const axiosResponse = await axiosInstance.get<ICar[]>("/cars");
    console.log(axiosResponse);
    const cars: ICar[] = axiosResponse.data;
    console.log(cars);
    return cars;

};
export const addCar = async (car: ICar) => {
    await axiosInstance.post("/cars", car);
}