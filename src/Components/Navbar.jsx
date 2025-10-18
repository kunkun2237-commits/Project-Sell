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
    const searchRef = useRef(null);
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
    };

    // Close search results when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowResults(false);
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

    return (
        <header>
            <nav className="w-full bg-neutral-900 flex justify-between items-center py-8 md:py-6 px-6">
                <div className="flex items-center gap-10 md:py-6 px-6">
                    <Link to="/" className="text-2xl text-white font-bold">
                        TechNest
                    </Link>
                </div>

                {/* Search Form */}
                <form className="relative" ref={searchRef} onSubmit={(e) => e.preventDefault()}>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search Product...."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            className="text-gray-500 text-2xl rounded-[35px] border bg-zinc-200 border-zinc-200 focus:outline-none py-5 px-10 pr-16 w-[300px] md:w-[900px]"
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

                    {/* Search Results Dropdown */}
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

                    {/* No Results Message */}
                    {showResults && searchTerm.length >= 1 && searchResults.length === 0 && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                            <div className="p-4 text-center text-gray-500">
                                No products found for "{searchTerm}"
                            </div>
                        </div>
                    )}
                </form>

                <div className="flex items-center gap-10">
                    <Link to="/cart" className="text-white relative">
                        <FaShoppingCart size={40} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                    <Link to="/login" className="text-white"><MdOutlineAccountCircle size={44} /></Link>
                </div>
            </nav>
            <div className="py-5 shadow-md bg-green-500 md:py-6 px-6">
                <ul className="text-3xl container mx-auto flex flex-wrap justify-between md:flex-row p-4 md:p-1 items-center">
                    <div className="flex gap-45">
                        <li className="text-white">
                            <Link to="/">Home</Link>
                        </li>
                        <li className="text-white">
                            <Link to="/product">Product List</Link>
                        </li>
                        <li className="text-white">
                            <Link to="/checkout">Checkout</Link>
                        </li>
                        <li className="text-white">
                            <Link to="/aboutus">About Us</Link>
                        </li>
                        <li className="text-white">
                            <Link to="/login">Login</Link>
                        </li>
                    </div>
                </ul>
            </div>
        </header>
    )
}

export default Navbar;