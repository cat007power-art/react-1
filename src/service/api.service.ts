import type {ProductModel} from "../models/ProductModel.ts";

const endPointProducts = "https://dummyjson.com/products";

export const loadProducts = async (): Promise<ProductModel[]> => {
    const response = await fetch(endPointProducts);

    if (!response.ok) {
        throw new Error(String(response.status));
    }

    const data = await response.json();
    return data.products;
};
