// Checkout.jsx
import React, { useState } from "react";
import { FaLock, FaCreditCard, FaArrowLeft, FaQrcode, FaMoneyBillWave } from "react-icons/fa";
import { MdLocalShipping, MdPayment } from "react-icons/md";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { useCart } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
    const { items, clearCart } = useCart();
    const navigate = useNavigate();
    const [activeStep, setActiveStep] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState("credit");
    const [orderComplete, setOrderComplete] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showQRPayment, setShowQRPayment] = useState(false);

    const shipping = 5.99;
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    const steps = [
        { number: 1, title: "Shipping", icon: <MdLocalShipping /> },
        { number: 2, title: "Payment", icon: <MdPayment /> },
        { number: 3, title: "Review", icon: <IoIosCheckmarkCircle /> }
    ];

    const handlePlaceOrder = async () => {
        setLoading(true);
        try {
            // Simulate API call - replace with your actual API
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Only clear cart after successful "payment"
            clearCart();
            setOrderComplete(true);

        } catch (error) {
            alert('Checkout error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (orderComplete) {
        return <OrderConfirmation total={total} items={items} />;
    }

    return (
        <div className="min-h-screen bg-gray-50 ">
            {/* Header */}
            <header className="bg-neutral-900 text-white py-8 shadow-lg mb-8">
                <div className="container mx-auto px-6 flex items-center justify-between">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-2xl hover:text-green-400 transition-colors"
                    >
                        <FaArrowLeft className="text-2xl" />
                        <span>Back to Cart</span>
                    </button>
                    <h1 className="text-4xl font-bold tracking-tight">TechNest</h1>
                    <div className="w-32"></div> {/* Spacer for balance */}
                </div>
            </header>

            <div className="container mx-auto px-6">
                {/* Progress Steps */}
                <div className="max-w-4xl mx-auto mb-12">
                    <div className="flex items-center justify-between relative">
                        {steps.map((step, index) => (
                            <div key={step.number} className="flex flex-col items-center z-10">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-semibold transition-all duration-300 ${activeStep >= step.number
                                    ? 'bg-green-500 text-white'
                                    : 'bg-gray-300 text-gray-600'
                                    }`}>
                                    {activeStep > step.number ? <IoIosCheckmarkCircle size={24} /> : step.icon}
                                </div>
                                <span className={`mt-2 text-sm font-medium ${activeStep >= step.number ? 'text-green-600' : 'text-gray-500'
                                    }`}>
                                    {step.title}
                                </span>
                            </div>
                        ))}
                        {/* Progress Line */}
                        <div className="absolute top-6 left-0 right-0 h-1 bg-gray-300 -z-10">
                            <div
                                className="h-full bg-green-500 transition-all duration-500"
                                style={{ width: `${((activeStep - 1) / (steps.length - 1)) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto">
                    {/* Checkout Form */}
                    <div className="lg:col-span-8">
                        <div className="bg-white rounded-xl shadow-md overflow-hidden">
                            {/* Shipping Information */}
                            {activeStep === 1 && (
                                <div className="p-8">
                                    <div className="flex items-center gap-3 mb-6">
                                        <MdLocalShipping className="text-green-500 text-xl" />
                                        <h2 className="text-2xl font-bold text-gray-900">Shipping Information</h2>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                            <input
                                                type="text"
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                placeholder="John"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                            <input
                                                type="text"
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                placeholder="Doe"
                                            />
                                        </div>
                                    </div>

                                    <div className="mb-6">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                        <input
                                            type="email"
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                            placeholder="john.doe@example.com"
                                        />
                                    </div>

                                    <div className="mb-6">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Shipping Address</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                            placeholder="123 Main Street"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                                            <input
                                                type="text"
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                placeholder="New York"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                                            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent">
                                                <option>Select State</option>
                                                <option>California</option>
                                                <option>New York</option>
                                                <option>Texas</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
                                            <input
                                                type="text"
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                placeholder="10001"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex justify-end">
                                        <button
                                            onClick={() => setActiveStep(2)}
                                            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
                                        >
                                            Continue to Payment
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Payment Information */}
                            {activeStep === 2 && (
                                <div className="p-8">
                                    <div className="flex items-center gap-3 mb-6">
                                        <FaCreditCard className="text-green-500 text-xl" />
                                        <h2 className="text-2xl font-bold text-gray-900">Payment Method</h2>
                                    </div>

                                    {!showQRPayment ? (
                                        <>
                                            <div className="space-y-4 mb-6">
                                                {[
                                                    { id: "credit", name: "Credit Card", icon: "💳" },
                                                    { id: "aba_qr", name: "ABA Pay", icon: "📱" },
                                                    { id: "acleda_qr", name: "Acleda QR", icon: "📱" },
                                                    { id: "paypal", name: "PayPal", icon: "🔵" },
                                                    { id: "cash", name: "Cash on Delivery", icon: "💵" }
                                                ].map(method => (
                                                    <label key={method.id} className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                                                        <input
                                                            type="radio"
                                                            name="payment"
                                                            value={method.id}
                                                            checked={paymentMethod === method.id}
                                                            onChange={(e) => {
                                                                setPaymentMethod(e.target.value);
                                                                if (e.target.value === 'aba_qr' || e.target.value === 'acleda_qr') {
                                                                    setShowQRPayment(true);
                                                                }
                                                            }}
                                                            className="text-green-500 focus:ring-green-500"
                                                        />
                                                        <span className="ml-3 text-lg">{method.icon} {method.name}</span>
                                                    </label>
                                                ))}
                                            </div>

                                            {paymentMethod === "credit" && (
                                                <div className="space-y-6">
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                                                        <input
                                                            type="text"
                                                            required
                                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                            placeholder="1234 5678 9012 3456"
                                                        />
                                                    </div>

                                                    <div className="grid grid-cols-2 gap-6">
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                                                            <input
                                                                type="text"
                                                                required
                                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                                placeholder="MM/YY"
                                                            />
                                                        </div>
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                                                            <input
                                                                type="text"
                                                                required
                                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                                placeholder="123"
                                                            />
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                                                        <input
                                                            type="text"
                                                            required
                                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                            placeholder="John Doe"
                                                        />
                                                    </div>
                                                </div>
                                            )}

                                            <div className="flex justify-between mt-8">
                                                <button
                                                    onClick={() => setActiveStep(1)}
                                                    className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200"
                                                >
                                                    Back to Shipping
                                                </button>
                                                <button
                                                    onClick={() => setActiveStep(3)}
                                                    className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
                                                    disabled={paymentMethod === 'aba_qr' || paymentMethod === 'acleda_qr'}
                                                >
                                                    Review Order
                                                </button>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="max-w-md mx-auto">
                                            <div className="text-center p-6 bg-white rounded-lg border border-gray-200">
                                                <h3 className="text-xl font-bold text-gray-900 mb-4">
                                                    Pay with {paymentMethod === 'aba_qr' ? 'ABA Pay' : 'Acleda QR'}
                                                </h3>

                                                {/* Static QR Code Images */}
                                                <div className="bg-gray-100 p-4 rounded-lg inline-block mb-4">
                                                    <img
                                                        src={
                                                            paymentMethod === 'aba_qr'
                                                                ? "/Image/Qr/aba-qr.png"  // Match your current structure
                                                                : "/Image/Qr/acleda-qr.png"
                                                        }
                                                        alt={`${paymentMethod === 'aba_qr' ? 'ABA' : 'Acleda'} QR Code`}
                                                        className="w-48 h-48 mx-auto object-contain"
                                                        onError={(e) => {
                                                            // Fallback if images don't load
                                                            e.target.style.display = 'none';
                                                            const fallbackDiv = document.createElement('div');
                                                            fallbackDiv.className = 'w-48 h-48 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-semibold mx-auto';
                                                            fallbackDiv.innerHTML = paymentMethod === 'aba_qr' ? 'ABA QR CODE' : 'ACLEDA QR CODE';
                                                            e.target.parentNode.appendChild(fallbackDiv);
                                                        }}
                                                    />
                                                </div>

                                                <div className="mb-6">
                                                    <div className="text-2xl font-bold text-green-600 mb-2">${total.toFixed(2)}</div>
                                                    <div className="text-sm text-gray-600">Order #: TN{Date.now().toString().slice(-6)}</div>
                                                </div>

                                                <div className="mb-6 text-left">
                                                    <h4 className="font-semibold mb-3">How to pay:</h4>
                                                    <ul className="space-y-2 text-sm">
                                                        <li className="flex items-center gap-3">
                                                            <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs">1</div>
                                                            Open {paymentMethod === 'aba_qr' ? 'ABA Mobile' : 'Acleda Mobile'} App
                                                        </li>
                                                        <li className="flex items-center gap-3">
                                                            <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs">2</div>
                                                            Tap {paymentMethod === 'aba_qr' ? "'Scan & Pay'" : "'QR Payment'"}
                                                        </li>
                                                        <li className="flex items-center gap-3">
                                                            <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs">3</div>
                                                            Scan this QR code
                                                        </li>
                                                        <li className="flex items-center gap-3">
                                                            <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs">4</div>
                                                            Confirm payment of ${total.toFixed(2)}
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div className="flex items-center justify-center gap-2 text-orange-600 mb-4 text-sm">
                                                    <IoIosCheckmarkCircle />
                                                    <span>Payment expires in 15 minutes</span>
                                                </div>

                                                <button
                                                    onClick={() => {
                                                        setShowQRPayment(false);
                                                        setActiveStep(3);
                                                    }}
                                                    className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                                                >
                                                    <FaQrcode />
                                                    I've Completed Payment
                                                </button>

                                                <div className="mt-4 text-xs text-gray-500">
                                                    After payment, click the button above to verify
                                                </div>
                                            </div>

                                            <button
                                                onClick={() => setShowQRPayment(false)}
                                                className="w-full mt-4 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200"
                                            >
                                                ← Back to Payment Methods
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Order Review */}
                            {activeStep === 3 && (
                                <div className="p-8">
                                    <div className="flex items-center gap-3 mb-6">
                                        <IoIosCheckmarkCircle className="text-green-500 text-xl" />
                                        <h2 className="text-2xl font-bold text-gray-900">Review Your Order</h2>
                                    </div>

                                    <div className="mb-8">
                                        <h3 className="text-lg font-semibold mb-4">Shipping Address</h3>
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="font-medium">John Doe</p>
                                            <p>123 Main Street</p>
                                            <p>New York, NY 10001</p>
                                            <p className="text-gray-600">john.doe@example.com</p>
                                        </div>
                                    </div>

                                    <div className="mb-8">
                                        <h3 className="text-lg font-semibold mb-4">Payment Method</h3>
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="font-medium">
                                                {paymentMethod === 'credit' && 'Credit Card ending in 3456'}
                                                {paymentMethod === 'aba_qr' && 'ABA Pay (QR Code)'}
                                                {paymentMethod === 'acleda_qr' && 'Acleda QR (QR Code)'}
                                                {paymentMethod === 'paypal' && 'PayPal'}
                                                {paymentMethod === 'cash' && 'Cash on Delivery'}
                                            </p>
                                            <p className="text-gray-600">
                                                {paymentMethod === 'credit' && 'Expires 12/25'}
                                                {(paymentMethod === 'aba_qr' || paymentMethod === 'acleda_qr') && 'QR Payment Completed'}
                                                {paymentMethod === 'paypal' && 'Connected Account'}
                                                {paymentMethod === 'cash' && 'Pay when delivered'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mb-8">
                                        <h3 className="text-lg font-semibold mb-4">Order Items</h3>
                                        <div className="space-y-4">
                                            {items.map(item => (
                                                <div key={item.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                                    <div className="flex items-center gap-4">
                                                        <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                                                        <div>
                                                            <div className="font-medium">{item.name}</div>
                                                            <div className="text-gray-600">Qty: {item.qty}</div>
                                                        </div>
                                                    </div>
                                                    <div className="font-semibold">${(item.price * item.qty).toFixed(2)}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex justify-between">
                                        <button
                                            onClick={() => setActiveStep(2)}
                                            className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200"
                                        >
                                            Back to Payment
                                        </button>
                                        <button
                                            onClick={handlePlaceOrder}
                                            disabled={loading}
                                            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 flex items-center gap-2 disabled:opacity-50"
                                        >
                                            <FaLock />
                                            {loading ? 'Processing...' : 'Place Order'}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-4">
                        <div className="bg-white rounded-xl shadow-md p-6 sticky top-6">
                            <h3 className="font-bold text-xl mb-6 text-gray-900 border-b pb-4">Order Summary</h3>

                            <div className="space-y-4 mb-6">
                                {items.map(item => (
                                    <div key={item.id} className="flex justify-between items-center">
                                        <div className="flex items-center gap-3">
                                            <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                                            <div>
                                                <div className="font-medium text-sm">{item.name}</div>
                                                <div className="text-gray-500 text-xs">Qty: {item.qty}</div>
                                            </div>
                                        </div>
                                        <div className="font-medium">${(item.price * item.qty).toFixed(2)}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3 border-t border-gray-200 pt-4 mb-6">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Shipping</span>
                                    <span>${shipping.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Tax</span>
                                    <span>${tax.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between font-bold text-lg border-t border-gray-200 pt-3">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-gray-500 justify-center">
                                <FaLock className="text-green-500" />
                                <span>Secure SSL Encryption</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Order Confirmation Component (unchanged)
function OrderConfirmation({ total, items }) {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-12">
            <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <IoIosCheckmarkCircle className="text-green-500 text-4xl" />
                </div>

                <h1 className="text-4xl font-bold text-gray-900 mb-4">Order Confirmed!</h1>
                <p className="text-gray-600 text-lg mb-2">Thank you for your purchase</p>
                <p className="text-gray-500 mb-8">Your order has been successfully placed</p>

                <div className="bg-gray-50 rounded-xl p-6 mb-8">
                    <div className="text-2xl font-bold text-green-600 mb-2">Order Complete</div>
                    <div className="text-lg font-semibold text-gray-900">Total: ${total.toFixed(2)}</div>
                </div>

                <div className="space-y-4 mb-8">
                    {items.map(item => (
                        <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                                <span className="font-medium">{item.name}</span>
                            </div>
                            <span className="font-semibold">${(item.price * item.qty).toFixed(2)}</span>
                        </div>
                    ))}
                </div>

                <div className="space-y-4">
                    <button
                        onClick={() => navigate('/product')}
                        className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200"
                    >
                        Continue Shopping
                    </button>
                    <button
                        onClick={() => navigate('/orders')}
                        className="w-full border border-gray-300 text-gray-700 font-medium py-4 px-6 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                    >
                        View Order Details
                    </button>
                </div>
            </div>
        </div>
    );
}