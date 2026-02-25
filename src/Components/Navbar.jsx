// Components/Navbar.jsx
import { Link } from 'react-router-dom'
import { FaShoppingCart } from "react-icons/fa";
import { MdOutlineAccountCircle } from "react-icons/md";
import { IoIosSearch, IoIosClose } from "react-icons/io";
import { useCart } from "../Context/CartContext";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import ProductApi from "../Api/ProductApi";

function Navbar() {
    const { cartCount } = useCart();
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const searchRef = useRef(null);
    const mobileMenuRef = useRef(null);
    const navigate = useNavigate();

    // Handle search input change
    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);

        if (value.length >= 1) {
            const filtered = ProductApi.filter(product =>
                product.name.toLowerCase().includes(value.toLowerCase()) ||
                product.category.toLowerCase().includes(value.toLowerCase()) ||
                product.description.toLowerCase().includes(value.toLowerCase())
            );
            setSearchResults(filtered);
            setShowResults(true);
        } else {
            setSearchResults([]);
            setShowResults(false);
        }
    };

    // Handle product click from search results
    const handleProductClick = (productId) => {
        navigate(`/product/${productId}`);
        setSearchTerm("");
        setShowResults(false);
        setIsMobileMenuOpen(false);
    };

    // Close search results when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowResults(false);
            }
            if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target) &&
                !event.target.closest('button[data-hamburger]')) {
                setIsMobileMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Clear search
    const clearSearch = () => {
        setSearchTerm("");
        setSearchResults([]);
        setShowResults(false);
    };

    // Toggle mobile menu
    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    // Handle navigation
    const handleNavClick = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <header>
            {/* Top Navigation Bar */}
            <nav className="w-full bg-neutral-900">
                {/* First Row: Logo, Icons, and Hamburger */}
                <div className="flex justify-between items-center py-4 px-4 sm:py-6 sm:px-6">
                    {/* Logo - Left Side */}
                    <div className="flex items-center">
                        <Link to="/" className="text-2xl text-white font-bold">
                            TechNest
                        </Link>
                    </div>

                    {/* Icons and Hamburger - Right Side */}
                    <div className="flex items-center gap-6">
                        {/* Cart and Login Icons */}
                        <div className="flex items-center gap-6">
                            <Link to="/cart" className="text-white relative">
                                <FaShoppingCart size={40} />
                                {cartCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>
                            <Link to="/login" className="text-white">
                                <MdOutlineAccountCircle size={44} />
                            </Link>
                        </div>

                        {/* Hamburger Menu */}
                        <button
                            data-hamburger
                            onClick={toggleMobileMenu}
                            className="text-white p-2 rounded-lg hover:bg-neutral-800 transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isMobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Second Row: Search Bar - Only show when menu is not open on mobile */}
                {!isMobileMenuOpen && (
                    <div className="flex justify-center pb-4 px-4 sm:pb-6">
                        <form className="relative w-full max-w-4xl" ref={searchRef} onSubmit={(e) => e.preventDefault()}>
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search Product...."
                                    value={searchTerm}
                                    onChange={handleSearchChange}
                                    className="text-gray-500 text-2xl rounded-[35px] border bg-zinc-200 border-zinc-200 focus:outline-none py-5 px-10 pr-16 w-full"
                                />
                                <div className="absolute right-10 top-1/2 -translate-y-1/2 flex items-center gap-2">
                                    {searchTerm && (
                                        <button
                                            type="button"
                                            onClick={clearSearch}
                                            className="text-gray-500 hover:text-gray-700 transition-colors"
                                        >
                                            <IoIosClose size={30} />
                                        </button>
                                    )}
                                    <button
                                        type="submit"
                                        className="text-gray-500 hover:text-white transition-colors"
                                    >
                                        <IoIosSearch size={35} />
                                    </button>
                                </div>
                            </div>

                            {/* Search Results Dropdown - EXACTLY YOUR ORIGINAL STYLES */}
                            {showResults && searchResults.length > 0 && (
                                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 max-h-80 overflow-y-auto z-50">
                                    <div className="p-2">
                                        <div className="text-sm text-gray-500 px-3 py-2 border-b">
                                            Found {searchResults.length} product{searchResults.length !== 1 ? 's' : ''}
                                        </div>
                                        {searchResults.map((product) => (
                                            <div
                                                key={product.id}
                                                onClick={() => handleProductClick(product.id)}
                                                className="flex items-center gap-3 p-3 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors"
                                            >
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="w-12 h-12 rounded-lg object-cover"
                                                />
                                                <div className="flex-1">
                                                    <div className="font-semibold text-gray-900 text-lg">
                                                        {product.name}
                                                    </div>
                                                    <div className="text-gray-600 text-sm">
                                                        ${product.price} • {product.category}
                                                    </div>
                                                </div>
                                                <div className="text-yellow-500 text-sm">
                                                    ⭐ {product.rating}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* No Results Message - EXACTLY YOUR ORIGINAL STYLES */}
                            {showResults && searchTerm.length >= 1 && searchResults.length === 0 && (
                                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                                    <div className="p-4 text-center text-gray-500">
                                        No products found for "{searchTerm}"
                                    </div>
                                </div>
                            )}
                        </form>
                    </div>
                )}
            </nav>

            {/* Desktop Navigation Menu */}
            <div className="hidden sm:block py-5 shadow-md bg-green-500 md:py-6 px-6">
                <div className="container mx-auto">
                    <ul className="text-xl md:text-2xl flex justify-evenly items-center">
                        <li className="text-white">
                            <Link
                                to="/"
                                className="px-4 py-2 hover:bg-green-600 rounded-lg transition-colors duration-200"
                            >
                                Home
                            </Link>
                        </li>
                        <li className="text-white">
                            <Link
                                to="/product"
                                className="px-4 py-2 hover:bg-green-600 rounded-lg transition-colors duration-200"
                            >
                                Product List
                            </Link>
                        </li>
                        <li className="text-white">
                            <Link
                                to="/checkout"
                                className="px-4 py-2 hover:bg-green-600 rounded-lg transition-colors duration-200"
                            >
                                Checkout
                            </Link>
                        </li>
                        <li className="text-white">
                            <Link
                                to="/aboutus"
                                className="px-4 py-2 hover:bg-green-600 rounded-lg transition-colors duration-200"
                            >
                                About Us
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            {isMobileMenuOpen && (
                <div
                    ref={mobileMenuRef}
                    className="sm:hidden fixed inset-0 top-32 bg-neutral-900 z-40 overflow-y-auto"
                >
                    <div className="p-6 space-y-6">
                        {/* Mobile Navigation Links */}
                        <div className="space-y-4">
                            <Link
                                to="/"
                                onClick={handleNavClick}
                                className="block text-white text-2xl py-4 px-4 rounded-lg hover:bg-neutral-800 transition-colors"
                            >
                                Home
                            </Link>
                            <Link
                                to="/product"
                                onClick={handleNavClick}
                                className="block text-white text-2xl py-4 px-4 rounded-lg hover:bg-neutral-800 transition-colors"
                            >
                                Product List
                            </Link>
                            <Link
                                to="/checkout"
                                onClick={handleNavClick}
                                className="block text-white text-2xl py-4 px-4 rounded-lg hover:bg-neutral-800 transition-colors"
                            >
                                Checkout
                            </Link>
                            <Link
                                to="/aboutus"
                                onClick={handleNavClick}
                                className="block text-white text-2xl py-4 px-4 rounded-lg hover:bg-neutral-800 transition-colors"
                            >
                                About Us
                            </Link>
                            <Link
                                to="/login"
                                onClick={handleNavClick}
                                className="block text-white text-2xl py-4 px-4 rounded-lg hover:bg-neutral-800 transition-colors"
                            >
                                Login
                            </Link>
                        </div>

                        {/* Mobile Cart Info */}
                        <div className="pt-6 border-t border-neutral-700">
                            <div className="text-white text-2xl">
                                Cart Items: <span className="text-green-400 font-bold">{cartCount}</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </header>
    )
}

export default Navbar;