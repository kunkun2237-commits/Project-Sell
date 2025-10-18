// Page/Product.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProductApi from "../Api/ProductApi";
import { useCart } from "../Context/CartContext";
import { useAlert } from "../Context/AlertContext";
import Alert from "../Components/Alert";

const Product = () => {
    const { addItem } = useCart();
    const { showAlert } = useAlert();
    const navigate = useNavigate();

    const handleProductClick = (productId) => {
        navigate(`/product/${productId}`);
    };

    const handleAddToCart = (product, e) => {
        e.stopPropagation(); // Prevent navigating to product detail
        addItem(product);
        showAlert(`${product.name} added to cart!`, 'success');
    };

    return (
        <>
            {/* Alert Component */}
            <Alert />

            {/* Product Grid - 3 images per row */}
            <div className="bg-neutral-950 min-h-screen py-10 px-6">
                <h1 className="text-4xl text-white font-bold mb-8 text-center">Trending Products</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {ProductApi.map((product) => (
                        <div
                            key={product.id}
                            className="bg-neutral-900 text-white p-6 rounded-2xl shadow-md hover:scale-105 transition-transform duration-300 cursor-pointer"
                            onClick={() => handleProductClick(product.id)}
                        >
                            {/* Product Image - FIXED: Proper image display */}
                            <div className="h-64 mb-4 overflow-hidden rounded-xl bg-gray-800 flex items-center justify-center">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="max-w-full max-h-full object-contain hover:scale-110 transition-transform duration-300"
                                />
                            </div>

                            {/* Product Info */}
                            <h2 className="text-xl font-semibold mb-3">{product.name}</h2>

                            {/* Rating and Price in same row */}
                            <div className="flex justify-between items-center mb-3">
                                <span className="text-yellow-500 text-lg">⭐ {product.rating}</span>
                                <span className="text-green-400 font-bold text-xl">${product.price}</span>
                            </div>

                            {/* Description if available */}
                            {product.description && (
                                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>
                            )}

                            {/* Category Badge */}
                            <div className="mb-4">
                                <span className="inline-block px-2 py-1 text-xs bg-blue-500 rounded-full capitalize">
                                    {product.category}
                                </span>
                            </div>

                            {/* Add to Cart Button */}
                            <button
                                onClick={(e) => handleAddToCart(product, e)}
                                className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-xl font-semibold transition-colors duration-200 text-lg"
                            >
                                Add to Cart
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Product;