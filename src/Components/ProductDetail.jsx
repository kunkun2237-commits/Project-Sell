import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../Api/ProductApi';
import { useCart } from '../Context/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addItem } = useCart();
    const product = getProductById(id);

    if (!product) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-xl">Product not found</div>
                <button
                    onClick={() => navigate('/product')}
                    className="ml-4 bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Back to Products
                </button>
            </div>
        );
    }

    const handleBuyNow = () => {
        addItem(product); // Add product to cart
        navigate('/checkout'); // Navigate to checkout page
    };

    const handleAddToCart = () => {
        addItem(product); // Add product to cart
        // Optionally, you can show a success message here
        alert(`${product.name} added to cart!`);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
                        {/* Product Image */}
                        <div className="flex justify-center items-center">
                            <div className="w-full max-w-md h-96 bg-gray-200 rounded-2xl flex items-center justify-center overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="flex flex-col justify-center space-y-6">
                            <h1 className="text-4xl font-bold text-gray-900">{product.name}</h1>

                            <div className="space-y-3">
                                <div className="flex items-center">
                                    <span className="text-lg font-semibold text-gray-700 w-24">Chip :</span>
                                    <span className="text-lg text-gray-600">{product.chip}</span>
                                </div>
                                <div className="flex items-center">
                                    <span className="text-lg font-semibold text-gray-700 w-24">Battery :</span>
                                    <span className="text-lg text-gray-600">{product.battery}</span>
                                </div>
                                <div className="flex items-center">
                                    <span className="text-lg font-semibold text-gray-700 w-24">Camera :</span>
                                    <span className="text-lg text-gray-600">{product.camera}</span>
                                </div>
                                <div className="flex items-center">
                                    <span className="text-lg font-semibold text-gray-700 w-24">Screen :</span>
                                    <span className="text-lg text-gray-600">{product.screen}</span>
                                </div>
                                <div className="flex items-center">
                                    <span className="text-lg font-semibold text-gray-700 w-24">Rating :</span>
                                    <span className="text-lg text-gray-600">⭐ {product.rating}</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center">
                                    <span className="text-2xl font-bold text-gray-900">Price : ${product.price}</span>
                                </div>

                                {/* Buy Now Button - Goes to Checkout */}
                                <button
                                    onClick={handleBuyNow}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl transition duration-300 transform hover:scale-105"
                                >
                                    Buy Now
                                </button>

                                {/* Add to Cart Button - Stays on page */}
                                <button
                                    onClick={handleAddToCart}
                                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-xl transition duration-300 transform hover:scale-105"
                                >
                                    Add to Cart
                                </button>

                                <button
                                    onClick={() => navigate('/product')}
                                    className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-4 px-6 rounded-xl transition duration-300"
                                >
                                    Back to Products
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Section */}
                <div className="mt-8 text-center">
                    <p className="text-gray-600 text-lg">TechNest-Shaping the future</p>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;