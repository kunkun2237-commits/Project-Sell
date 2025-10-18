// Page/AboutUS.jsx
import React from "react";
import { FaTrophy, FaShieldAlt, FaRocket, FaUsers, FaAward, FaHeart, FaShippingFast, FaHeadset, FaStar, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const AboutUS = () => {
    const navigate = useNavigate();

    const achievements = [
        {
            icon: <FaTrophy className="text-4xl text-yellow-500" />,
            image: "🏆",
            title: "Best E-Commerce Website 2024",
            description: "Awarded by Tech Excellence Awards for outstanding user experience and innovation",
            badge: "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?w=150&h=150&fit=crop&crop=center"
        },
        {
            icon: <FaShieldAlt className="text-4xl text-green-500" />,
            image: "🛡️",
            title: "100% Safe & Secure",
            description: "Verified by TrustGuard with zero security breaches since our launch",
            badge: "https://images.unsplash.com/photo-1563013541-5b0c0a4a0e5a?w=150&h=150&fit=crop&crop=center"
        },
        {
            icon: <FaRocket className="text-4xl text-blue-500" />,
            image: "🚀",
            title: "Fastest Delivery",
            description: "98% of orders delivered within 24 hours across major cities",
            badge: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=150&h=150&fit=crop&crop=center"
        },
        {
            icon: <FaUsers className="text-4xl text-purple-500" />,
            image: "👥",
            title: "1M+ Happy Customers",
            description: "Join our growing community of satisfied tech enthusiasts",
            badge: "https://images.unsplash.com/photo-1557838923-7e6c54e7a1aa?w=150&h=150&fit=crop&crop=center"
        }
    ];

    const awards = [
        {
            image: "https://m.media-amazon.com/images/I/611w7GEAwNL.jpg",
            title: "E-Commerce Excellence 2024",
            organization: "Digital Business Awards",
            year: "2024"
        },
        {
            image: "https://www.diyawards.com/images/products/themes/shangyang/770-detail-customer-service-excellence-award-plaque.jpg",
            title: "Customer Choice Award",
            organization: "Consumer Tech Association",
            year: "2023"
        },
        {
            image: "https://cdn.thenationonlineng.net/wp-content/uploads/2025/10/16111729/Maxitech-Global.jpg",
            title: "Fastest Growing Tech Retailer",
            organization: "Tech Industry Awards",
            year: "2023"
        },
        {
            image: "https://www.shutterstock.com/shutterstock/videos/17337487/thumb/11.jpg?ip=x480",
            title: "Best Customer Service",
            organization: "Service Excellence Council",
            year: "2024"
        }
    ];

    const stats = [
        { number: "500K+", label: "Products Sold", icon: "📦" },
        { number: "99.8%", label: "Positive Reviews", icon: "⭐" },
        { number: "24/7", label: "Customer Support", icon: "🎧" },
        { number: "50+", label: "Countries Served", icon: "🌎" }
    ];

    const features = [
        {
            icon: <FaShippingFast className="text-2xl text-green-500" />,
            title: "Lightning Fast Delivery",
            description: "Same-day delivery available in major cities. Free shipping on orders over $50."
        },
        {
            icon: <FaShieldAlt className="text-2xl text-blue-500" />,
            title: "100% Authentic Products",
            description: "All products are genuine with manufacturer warranty. No fakes, no compromises."
        },
        {
            icon: <FaHeadset className="text-2xl text-purple-500" />,
            title: "24/7 Expert Support",
            description: "Our tech experts are always ready to help you make the right choice."
        },
        {
            icon: <FaAward className="text-2xl text-yellow-500" />,
            title: "Award-Winning Service",
            description: "Recognized for excellence in customer service and product quality."
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header Section - Added from your second code */}
            <header className="bg-neutral-900 text-white py-8 shadow-lg">
                <div className="container mx-auto px-6 flex items-center justify-between">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-2xl hover:text-green-400 transition-colors"
                    >
                        <FaArrowLeft className="text-2xl" />
                        <span>Back</span>
                    </button>
                    <h1 className="text-4xl font-bold tracking-tight">TechNest</h1>
                    <div className="w-32"></div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="bg-gradient-to-r from-neutral-900 to-green-900 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10 text-6xl">🏆</div>
                    <div className="absolute top-20 right-20 text-5xl">⭐</div>
                    <div className="absolute bottom-20 left-20 text-4xl">🎯</div>
                    <div className="absolute bottom-10 right-10 text-6xl">🚀</div>
                </div>
                <div className="container mx-auto px-6 text-center relative z-10">
                    <h1 className="text-5xl font-bold mb-6">About TechNest</h1>
                    <p className="text-xl mb-8 max-w-3xl mx-auto">
                        Your trusted partner in technology since 2020. Award-winning service with
                        millions of satisfied customers worldwide.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <div className="bg-green-500 px-6 py-2 rounded-full font-semibold flex items-center gap-2">
                            <FaTrophy /> Award Winning
                        </div>
                        <div className="bg-blue-500 px-6 py-2 rounded-full font-semibold flex items-center gap-2">
                            <FaRocket /> Fast Delivery
                        </div>
                        <div className="bg-purple-500 px-6 py-2 rounded-full font-semibold flex items-center gap-2">
                            <FaShieldAlt /> 100% Secure
                        </div>
                    </div>
                </div>
            </section>

            {/* Awards Gallery Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Awards & Recognition</h2>
                        <p className="text-gray-600 text-lg">Proudly recognized by industry leaders</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {awards.map((award, index) => (
                            <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                                <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-1 rounded-2xl mb-4 mx-auto w-32 h-32 flex items-center justify-center shadow-lg">
                                    <div className="bg-white w-full h-full rounded-xl flex items-center justify-center">
                                        <img
                                            src={award.image}
                                            alt={award.title}
                                            className="w-24 h-24 rounded-lg object-cover"
                                        />
                                    </div>
                                </div>
                                <h3 className="text-lg font-semibold mb-2 text-gray-900">{award.title}</h3>
                                <p className="text-gray-600 text-sm mb-1">{award.organization}</p>
                                <div className="text-yellow-500 font-bold">{award.year}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Achievements Section */}
            <section className="py-16 bg-gray-100">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Achievements</h2>
                        <p className="text-gray-600 text-lg">Milestones that define our excellence</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {achievements.map((achievement, index) => (
                            <div key={index} className="text-center p-6 bg-white rounded-xl hover:shadow-xl transition-all duration-300 border border-gray-200">
                                <div className="relative mb-4">
                                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-3xl shadow-lg">
                                        {achievement.image}
                                    </div>
                                    <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
                                        ✓
                                    </div>
                                </div>
                                <h3 className="text-xl font-semibold mb-3 text-gray-900">{achievement.title}</h3>
                                <p className="text-gray-600 text-sm">{achievement.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-gradient-to-r from-green-500 to-green-600 text-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {stats.map((stat, index) => (
                            <div key={index} className="transform hover:scale-110 transition-transform duration-300">
                                <div className="text-5xl mb-2">{stat.icon}</div>
                                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                                <div className="text-lg opacity-90">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trophy Wall Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Trophy Collection</h2>
                        <p className="text-gray-600 text-lg">Hard-earned recognition for excellence</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                        {[
                            {
                                image: "https://5.imimg.com/data5/SELLER/Default/2024/6/429422082/HM/UU/AA/9517621/excellence-award-trophy.jpg",
                                title: "Excellence Award"
                            },
                            {
                                image: "https://www.giminstitute.org/wp-content/uploads/2024/07/GIMMI-INNOVATION-AWARDS-TROPY_3.png",
                                title: "Innovation Award"
                            },
                            {
                                image: "https://awardco.my.site.com/Customerhelp/servlet/rtaImage?eid=ka06S000001E2wI&feoid=00N6S00000LU5XL&refid=0EM6S000009yEp6",
                                title: "Service Award"
                            },
                            {
                                image: "https://brucefox.com/wp-content/uploads/2015/12/Caterpillar-Highest-Sales-Growth-Award-1-e1524753317761.png",
                                title: "Growth Award"
                            },
                            {
                                image: "https://thumbs.dreamstime.com/z/quality-award-best-top-recommended-trophy-words-d-illustration-79895395.jpg",
                                title: "Quality Award"
                            },
                            {
                                image: "https://salam.sa/campaign/img/ookla-award.png",
                                title: "Speed Award"
                            },
                            {
                                image: "https://i0.wp.com/scoutingmagazine.org/wp-content/uploads/2013/12/VenturingTrustFAQs.png?fit=400%2C400&ssl=1",
                                title: "Trust Award"
                            },
                            {
                                image: "https://smartvalue.biz/wp-content/uploads/2025/03/DYNERGIC-award-poster-copy.webp",
                                title: "Value Award"
                            }
                        ].map((trophy, index) => (
                            <div key={index} className="text-center group">
                                <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-2 rounded-2xl mb-3 shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                                    <div className="bg-white rounded-xl p-4">
                                        <img
                                            src={trophy.image}
                                            alt={trophy.title}
                                            className="w-16 h-16 mx-auto object-cover rounded-lg"
                                        />
                                    </div>
                                </div>
                                <div className="text-sm text-gray-600 font-semibold">
                                    {trophy.title}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* Why Choose Us Section */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose TechNest?</h2>
                        <p className="text-gray-600 text-lg">We go above and beyond for our customers</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="flex items-start gap-4 p-6 bg-white rounded-xl hover:shadow-md transition-all duration-300 border border-gray-200">
                                <div className="flex-shrink-0 mt-1">
                                    {feature.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
                                    <p className="text-gray-600">{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Badges Section */}
            <section className="py-16 bg-neutral-900 text-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4">Certified Excellence</h2>
                        <p className="text-gray-300 text-lg">Verified by industry authorities</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <div className="text-center p-6 bg-gray-800 rounded-xl border border-gray-700">
                            <div className="text-5xl mb-4">🛡️</div>
                            <h3 className="text-xl font-semibold mb-3">SSL Encrypted</h3>
                            <p className="text-gray-300">All transactions are 256-bit SSL encrypted for maximum security</p>
                        </div>

                        <div className="text-center p-6 bg-gray-800 rounded-xl border border-gray-700">
                            <div className="text-5xl mb-4">❤️</div>
                            <h3 className="text-xl font-semibold mb-3">No Scam Guarantee</h3>
                            <p className="text-gray-300">100% genuine products with money-back guarantee</p>
                        </div>

                        <div className="text-center p-6 bg-gray-800 rounded-xl border border-gray-700">
                            <div className="text-5xl mb-4">⭐</div>
                            <h3 className="text-xl font-semibold mb-3">Verified Seller</h3>
                            <p className="text-gray-300">Certified by E-Commerce Trust Alliance</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-green-500 to-green-600 text-white">
                <div className="container mx-auto px-6 text-center">
                    <div className="flex justify-center mb-6">
                        <div className="text-6xl">🏆</div>
                    </div>
                    <h2 className="text-4xl font-bold mb-4">Join Our Award-Winning Community</h2>
                    <p className="text-xl mb-8 opacity-90">
                        Experience why millions choose TechNest for their tech needs
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => navigate('/product')}
                            className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 flex items-center gap-2 justify-center"
                        >
                            🛒 Shop Award-Winning Products
                        </button>
                        <button
                            onClick={() => navigate('/product')}
                            className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-all duration-200 flex items-center gap-2 justify-center"
                        >
                            ⭐ View Customer Reviews
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutUS;