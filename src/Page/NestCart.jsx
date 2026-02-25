// TechNestCart.jsx
import React, { useMemo, useState } from "react";
import { FaShoppingCart, FaTrash, FaArrowLeft } from "react-icons/fa";
import { MdOutlineAccountCircle, MdLocalShipping } from "react-icons/md";
import { IoIosRemove, IoIosAdd } from "react-icons/io";
import { RiCouponLine } from "react-icons/ri";
import { useCart } from "../Context/CartContext";
import Alert from "../Components/Alert";
import { useNavigate } from "react-router-dom";

export default function TechNestCart() {
    const { items, changeQty, removeItem, clearCart, cartCount } = useCart();
    const navigate = useNavigate();

    const [coupon, setCoupon] = useState("");
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const shipping = 2.0;

    const subtotal = useMemo(
        () => items.reduce((sum, it) => sum + it.price * it.qty, 0),
        [items]
    );

    const discount = useMemo(() => {
        if (!appliedCoupon) return 0;
        if (appliedCoupon === "SAVE10") return subtotal * 0.1;
        if (appliedCoupon === "TAKE50") return 50;
        return 0;
    }, [appliedCoupon, subtotal]);

    const total = useMemo(
        () => Math.max(0, subtotal - discount + shipping),
        [subtotal, discount]
    );

    function applyCoupon() {
        const code = coupon.trim().toUpperCase();
        if (code === "SAVE10" || code === "TAKE50") {
            setAppliedCoupon(code);
            setCoupon("");
            return;
        }
        alert("Coupon not recognized. Try SAVE10 or TAKE50.");
    }

    function handleCheckout() {
        // Simply navigate to checkout - DON'T clear cart here
        navigate("/checkout");
    }

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800">
            <Alert />

            {/* Header - Matches Navbar Colors */}
            <header className="bg-neutral-900 text-white py-4 shadow-lg">
                <div className="container mx-auto px-6 flex items-center justify-between">
                    <a href="/Project-Sell/product" className="flex items-center gap-2 text-xl hover:text-green-400 transition-colors">
                        <FaArrowLeft className="text-xl" />
                        <span>Continue Shopping</span>
                    </a>
                    <h1 className="text-4xl font-bold tracking-tight">TechNest</h1>
                    <div className="flex items-center gap-8">
                        <div className="relative group cursor-pointer">
                            <div className="flex items-center gap-2 p-2 rounded-lg group-hover:bg-neutral-800 transition-colors">
                                <FaShoppingCart size={28} />
                                {cartCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                                        {cartCount}
                                    </span>
                                )}
                                <span className="font-medium">Cart</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer">
                            <MdOutlineAccountCircle size={28} />
                            <span className="font-medium">Account</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-6 py-10">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-4xl font-bold text-gray-900">Your Shopping Cart</h2>
                    <span className="text-lg text-gray-600">{items.length} {items.length === 1 ? 'item' : 'items'}</span>
                </div>

                {items.length === 0 ? (
                    <div className="bg-white rounded-xl shadow-md p-12 text-center">
                        <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                            <FaShoppingCart className="text-gray-400 text-4xl" />
                        </div>
                        <h3 className="text-2xl font-semibold text-gray-700 mb-4">Your cart is empty</h3>
                        <p className="text-gray-500 mb-8 max-w-md mx-auto">
                            Looks like you haven't added any products to your cart yet. Start shopping to find amazing tech deals!
                        </p>
                        <a
                            href="/product"
                            className="inline-block bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-200"
                        >
                            Start Shopping
                        </a>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Cart Items */}
                        <section className="lg:col-span-8">
                            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                                <div className="p-6 border-b border-gray-200 bg-neutral-900 text-white">
                                    <h3 className="text-xl font-semibold">Cart Items</h3>
                                </div>
                                <ul className="divide-y divide-gray-100">
                                    {items.map((item) => (
                                        <li key={item.id} className="p-6 hover:bg-gray-50 transition-colors duration-150">
                                            <div className="grid grid-cols-12 gap-6 items-center">
                                                <div className="col-span-3">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-full h-32 object-cover rounded-lg border border-gray-200"
                                                    />
                                                </div>
                                                <div className="col-span-3">
                                                    <div className="font-semibold text-lg text-gray-900 mb-1">{item.name}</div>
                                                    <div className="text-gray-500 text-sm">In stock</div>
                                                </div>
                                                <div className="col-span-2 text-center">
                                                    <div className="font-medium text-gray-900 text-lg">${item.price.toFixed(2)}</div>
                                                </div>
                                                <div className="col-span-2 flex items-center justify-center">
                                                    <div className="inline-flex items-center gap-3 bg-gray-100 rounded-lg px-4 py-2">
                                                        <button
                                                            onClick={() => changeQty(item.id, -1)}
                                                            className="text-gray-600 hover:text-green-500 transition-colors"
                                                        >
                                                            <IoIosRemove size={20} />
                                                        </button>
                                                        <div className="font-medium w-8 text-center">{item.qty}</div>
                                                        <button
                                                            onClick={() => changeQty(item.id, 1)}
                                                            className="text-gray-600 hover:text-green-500 transition-colors"
                                                        >
                                                            <IoIosAdd size={20} />
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="col-span-1 text-center">
                                                    <div className="font-semibold text-lg text-gray-900">${(item.price * item.qty).toFixed(2)}</div>
                                                </div>
                                                <div className="col-span-1 text-center">
                                                    <button
                                                        onClick={() => removeItem(item.id)}
                                                        className="w-10 h-10 rounded-full border border-gray-300 text-red-500 hover:bg-red-50 transition-colors duration-200 flex items-center justify-center"
                                                    >
                                                        <FaTrash size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                                <div className="p-4 border-t border-gray-200 flex justify-end">
                                    <button
                                        onClick={clearCart}
                                        className="text-red-500 hover:text-red-700 font-medium flex items-center gap-2 transition-colors"
                                    >
                                        <FaTrash size={16} />
                                        Clear Cart
                                    </button>
                                </div>
                            </div>
                        </section>

                        {/* Order Summary */}
                        <aside className="lg:col-span-4">
                            <div className="bg-white rounded-xl shadow-md p-6 sticky top-6">
                                <h3 className="font-bold text-xl mb-6 text-gray-900">Order Summary</h3>

                                <div className="space-y-4 mb-6">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Subtotal</span>
                                        <span className="font-medium">${subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 flex items-center gap-2">
                                            <MdLocalShipping />
                                            Shipping
                                        </span>
                                        <span className="font-medium">${shipping.toFixed(2)}</span>
                                    </div>

                                    {discount > 0 && (
                                        <div className="flex justify-between text-green-600">
                                            <span>Discount</span>
                                            <span className="font-medium">- ${discount.toFixed(2)}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="border-t border-gray-200 pt-4 mb-6">
                                    <div className="flex justify-between font-bold text-lg">
                                        <span>Total</span>
                                        <span>${total.toFixed(2)}</span>
                                    </div>
                                </div>

                                {/* Coupon Section */}
                                <div className="mb-6">
                                    <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                        <RiCouponLine />
                                        Add coupon code
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            value={coupon}
                                            onChange={(e) => setCoupon(e.target.value)}
                                            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                            placeholder="Enter code"
                                        />
                                        <button
                                            onClick={applyCoupon}
                                            className="px-4 py-3 bg-green-100 text-green-700 font-medium text-sm border border-green-200 rounded-lg hover:bg-green-200 transition-colors"
                                        >
                                            Apply
                                        </button>
                                    </div>
                                    {appliedCoupon && (
                                        <div className="mt-2 text-sm text-green-600 font-medium">
                                            Applied coupon: {appliedCoupon}
                                        </div>
                                    )}
                                    <div className="mt-2 text-xs text-gray-500">
                                        Try codes: SAVE10 (10% off) or TAKE50 ($50 off)
                                    </div>
                                </div>

                                <button
                                    onClick={handleCheckout}
                                    className="w-full bg-green-500 hover:bg-green-600 text-white py-4 font-semibold rounded-lg shadow-md transition-all duration-200 flex items-center justify-center gap-2"
                                >
                                    <FaShoppingCart />
                                    PROCEED TO CHECKOUT
                                </button>

                                <div className="mt-4 text-center text-sm text-gray-500">
                                    Free returns within 30 days
                                </div>
                            </div>

                            {/* Security Badge */}
                            <div className="mt-6 bg-white rounded-xl shadow-md p-4 text-center">
                                <div className="flex justify-center items-center gap-4 text-gray-600">
                                    <div className="text-xs">
                                        <div className="font-semibold">Secure Checkout</div>
                                        <div>256-bit SSL Encryption</div>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="bg-neutral-900 text-white py-8 mt-12">
                <div className="container mx-auto px-6 text-center">
                    <p className="text-gray-400">© 2025 TechNest. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}