import React from 'react'
import { Link } from 'react-router-dom'
import { Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

// Import your assets
import Msi1 from './../assets/Image/Slidebar/Msi1.png'
import Msi4 from './../assets/Image/Slidebar/Msi4.png'
import Msi5 from './../assets/Image/Slidebar/Msi5.png'
import Msi6 from './../assets/Image/Slidebar/Msi6.png'
import Msi from './../assets/Category/Msi.png'
import Apple from './../assets/Category/Apple.png'
import Android from './../assets/Category/Android.png'
import Watch from './../assets/Category/Watch.png'
import Laptop1 from './../assets/Homepage/Laptop1.png'
import Phone1 from './../assets/Homepage/Phone1.png'
import Watch1 from './../assets/Homepage/Watch1.png'

const Home = () => {
    return (
        <div className="">
            {/* Hero Slider Section */}
            <section className="mx-auto">
                <Swiper
                    spaceBetween={30}
                    pagination={{
                        clickable: true,
                    }}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    modules={[Pagination, Autoplay]}
                    className="mySwiper"
                >
                    <SwiperSlide>
                        <img className='w-full h-[507px]' src={Msi1} alt="" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img className='w-full h-[507px]' src={Msi4} alt="" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img className='w-full h-[507px]' src={Msi6} alt="" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img className='w-full h-[507px]' src={Msi5} alt="" />
                    </SwiperSlide>
                </Swiper>
            </section>

            {/* Categories Section */}
            <section className="container mx-auto px-4 my-8">
                <div className="grid grid-cols-4 gap-6 text-center">
                    {[
                        { img: Watch, label: "Smart Watch" },
                        { img: Msi, label: "Laptop" },
                        { img: Apple, label: "iPhone" },
                        { img: Android, label: "Android" },
                    ].map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center">
                            <div className="w-24 h-24 flex items-center justify-center rounded-full bg-gray-200 overflow-hidden shadow-md">
                                <img
                                    src={item.img}
                                    alt={item.label}
                                    className="w-18 h-18 object-contain"
                                />
                            </div>
                            <p className="mt-3 text-lg font-semibold">{item.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Trending Products Section */}
            <section className="container mx-auto px-4 my-10">
                <h2 className="text-2xl font-bold mb-6">Trending Products</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        {
                            title: "MSI Gaming Laptop",
                            img: Laptop1,
                            tag: "BUY",
                        },
                        {
                            title: "Iphone 12",
                            img: Phone1,
                            tag: "NEW",
                        },
                        {
                            title: "Smart Watch",
                            img: Watch1,
                            tag: "BUY",
                        },
                    ].map((product, idx) => (
                        <div
                            key={idx}
                            className="relative rounded-xl overflow-hidden shadow-lg group"
                        >
                            <img
                                src={product.img}
                                alt={product.title}
                                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/30 flex items-end">
                                <div className="p-4 text-white">
                                    <h3 className="font-semibold text-lg">{product.title}</h3>
                                    <span className="inline-block mt-2 px-3 py-1 text-sm bg-green-500 rounded-full">
                                        {product.tag}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer Section */}
            <footer className="bg-neutral-900 text-white pt-12 pb-6">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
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

                        <div className="space-y-4">
                            <h4 className="text-xl font-semibold text-green-500">Quick Links</h4>
                            <ul className="space-y-2">
                                <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
                                <li><Link to="/product" className="text-gray-300 hover:text-white transition-colors">Product List</Link></li>
                                <li><Link to="/checkout" className="text-gray-300 hover:text-white transition-colors">Checkout</Link></li>
                                <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
                                <li><Link to="/faq" className="text-gray-300 hover:text-white transition-colors">FAQ</Link></li>
                            </ul>
                        </div>

                        <div className="space-y-4">
                            <h4 className="text-xl font-semibold text-green-500">Categories</h4>
                            <ul className="space-y-2">
                                <li><Link to="/category/laptops" className="text-gray-300 hover:text-white transition-colors">Laptops</Link></li>
                                <li><Link to="/category/smartphones" className="text-gray-300 hover:text-white transition-colors">Smartphones</Link></li>
                                <li><Link to="/category/smart-watches" className="text-gray-300 hover:text-white transition-colors">Smart Watches</Link></li>
                                <li><Link to="/category/accessories" className="text-gray-300 hover:text-white transition-colors">Accessories</Link></li>
                                <li><Link to="/category/gaming" className="text-gray-300 hover:text-white transition-colors">Gaming</Link></li>
                            </ul>
                        </div>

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

                    <div className="border-t border-gray-700 pt-8 mb-8">
                        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                            <div className="text-center md:text-left">
                                <h4 className="text-xl font-semibold text-green-500 mb-2">Subscribe to Our Newsletter</h4>
                                <p className="text-gray-300">Get the latest updates on new products and upcoming sales</p>
                            </div>
                            <div className="flex space-x-2">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-green-500 w-64"
                                />
                                <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-colors">Subscribe</button>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-700 pt-6">
                        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                            <p className="text-gray-400 text-sm">© {new Date().getFullYear()} TechNest. All rights reserved.</p>
                            <div className="flex space-x-6 text-sm">
                                <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
                                <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link>
                                <Link to="/return" className="text-gray-400 hover:text-white transition-colors">Return Policy</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Home