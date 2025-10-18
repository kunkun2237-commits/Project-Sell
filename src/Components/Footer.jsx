// Footer.jsx
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

function Footer() {
    return (
        <footer className="bg-neutral-900 text-white pt-12 pb-6">
            <div className="container mx-auto px-6">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-green-500">TechNest</h3>
                        <p className="text-gray-300 leading-relaxed">
                            Your one-stop destination for the latest technology products and gadgets.
                            We provide quality electronics with excellent customer service.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                                <FaFacebook size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                                <FaTwitter size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                                <FaInstagram size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                                <FaLinkedin size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-xl font-semibold text-green-500">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/product" className="text-gray-300 hover:text-white transition-colors">
                                    Product List
                                </Link>
                            </li>
                            <li>
                                <Link to="/checkout" className="text-gray-300 hover:text-white transition-colors">
                                    Checkout
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/faq" className="text-gray-300 hover:text-white transition-colors">
                                    FAQ
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="space-y-4">
                        <h4 className="text-xl font-semibold text-green-500">Categories</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/category/laptops" className="text-gray-300 hover:text-white transition-colors">
                                    Laptops
                                </Link>
                            </li>
                            <li>
                                <Link to="/category/smartphones" className="text-gray-300 hover:text-white transition-colors">
                                    Smartphones
                                </Link>
                            </li>
                            <li>
                                <Link to="/category/smart-watches" className="text-gray-300 hover:text-white transition-colors">
                                    Smart Watches
                                </Link>
                            </li>
                            <li>
                                <Link to="/category/accessories" className="text-gray-300 hover:text-white transition-colors">
                                    Accessories
                                </Link>
                            </li>
                            <li>
                                <Link to="/category/gaming" className="text-gray-300 hover:text-white transition-colors">
                                    Gaming
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h4 className="text-xl font-semibold text-green-500">Contact Us</h4>
                        <div className="space-y-3">
                            <div className="flex items-center space-x-3">
                                <FaMapMarkerAlt className="text-green-500" />
                                <span className="text-gray-300">123 Tech Street, Digital City</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <FaPhone className="text-green-500" />
                                <span className="text-gray-300">+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <FaEnvelope className="text-green-500" />
                                <span className="text-gray-300">support@technest.com</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Newsletter Subscription */}
                <div className="border-t border-gray-700 pt-8 mb-8">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <div className="text-center md:text-left">
                            <h4 className="text-xl font-semibold text-green-500 mb-2">
                                Subscribe to Our Newsletter
                            </h4>
                            <p className="text-gray-300">
                                Get the latest updates on new products and upcoming sales
                            </p>
                        </div>
                        <div className="flex space-x-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-green-500 w-64"
                            />
                            <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-colors">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-700 pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <p className="text-gray-400 text-sm">
                            © {new Date().getFullYear()} TechNest. All rights reserved.
                        </p>
                        <div className="flex space-x-6 text-sm">
                            <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">
                                Privacy Policy
                            </Link>
                            <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">
                                Terms of Service
                            </Link>
                            <Link to="/return" className="text-gray-400 hover:text-white transition-colors">
                                Return Policy
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;