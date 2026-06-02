import "./Products.css";
import {useEffect, useState} from "react";
import type {ProductModel} from "../../models/ProductModel";
import {loadProducts} from "../../service/api.service";

export const Products: React.FC = () => {
    const [products, setProducts] = useState<ProductModel[]>([]);

    useEffect(() => {
        loadProducts().then(setProducts).catch(console.error);
    }, []);

    return (
        <div className="products">
            <h2>Product list</h2>
            <div className="product-grid">
                {products.map(product => (
                    <div key={product.id} className="product-card">
                        <img src={product.thumbnail} alt={product.title} />
                        <h3>{product.title}</h3>
                        <p>{product.description}</p>
                        <p><strong>Price:</strong> ${product.price}</p>
                        <small>Category: {product.category} | Brand: {product.brand}</small>
                    </div>
                ))}
            </div>
        </div>
    );
};
