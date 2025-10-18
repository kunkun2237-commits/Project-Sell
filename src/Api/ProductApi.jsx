// ProductApi.jsx - Updated with detailed product information
const ProductApi = [
    {
        id: 1,
        name: "KeeUiU Gaming Laptop",
        price: 259.99,
        rating: 4.5,
        image: "https://img.kwcdn.com/product/fancy/8e32981d-b54d-4a4d-ae70-2f00dc5e2ce1.jpg?imageView2/2/w/500/q/60/format/webp",
        chip: "Intel Core i5",
        battery: "6 hours",
        camera: "720p HD",
        screen: "15.6 inch",
        category: "Laptop",
        description: "High-performance gaming laptop with excellent graphics"
    },
    {
        id: 2,
        name: "KeeUiU Gaming Laptop Pro",
        price: 649.99,
        rating: 4.8,
        image: "https://i5.walmartimages.com/seo/KeeUiU-16-inch-Laptop-Computer-intel-Core-i5-Laptop-Gaming-laptops-up-to3-60-GHz-16-GB-RAM-512-SSD-Storage-Supports-180-Angle-Opening-Full-HD-IPS-Dis_495dc424-2b40-4c14-9f34-2af7c2a1b4ba.86afeb57146e2ae6d756ebde3364de6e.jpeg",
        chip: "Intel Core i7",
        battery: "8 hours",
        camera: "1080p Full HD",
        screen: "16 inch",
        category: "Laptop",
        description: "Professional gaming laptop with advanced features"
    },
    {
        id: 3,
        name: "Ordinateur Portable",
        price: 300.90,
        rating: 4.7,
        image: "https://m.media-amazon.com/images/I/71lHbhBipnL._UF350,350_QL80_.jpg",
        chip: "AMD Ryzen 5",
        battery: "7 hours",
        camera: "720p HD",
        screen: "14 inch",
        category: "Laptop",
        description: "Compact and portable laptop for everyday use"
    },
    {
        id: 4,
        name: "DARYUKUM Laptop",
        price: 149.99,
        rating: 4.0,
        image: "https://m.media-amazon.com/images/I/71KrpqQUsOL.jpg",
        chip: "Intel Celeron",
        battery: "5 hours",
        camera: "720p HD",
        screen: "15.6 inch",
        category: "Laptop",
        description: "Budget-friendly laptop for basic computing needs"
    },
    {
        id: 5,
        name: "Apple MacBook Pro Laptop",
        price: 999.9,
        rating: 5.0,
        image: "https://i5.walmartimages.com/seo/Apple-MacBook-Pro-Laptop-13-3-Intel-Core-i7-16GB-RAM-256GB-SSD-Mac-OSx-Catalina-Gray-MPXV2LL-A-BTO-Pre-Owned-Like-New_eff9a293-dcac-4652-bf50-89c891e7f636.f3772c25589902d95a252acbaa60520e.jpeg",
        chip: "Apple M2 Pro",
        battery: "18 hours",
        camera: "1080p FaceTime HD",
        screen: "13.3 inch",
        category: "MacBook",
        description: "Professional MacBook Pro with powerful performance"
    },
    {
        id: 6,
        name: "Apple MacBook Air 13 M2",
        price: 789.00,
        rating: 5.0,
        image: "https://www.apple.com/newsroom/images/product/mac/standard/Apple_new-macbookair-wallpaper-screen_11102020_big.jpg.large.jpg",
        chip: "Apple M2",
        battery: "15 hours",
        camera: "1080p FaceTime HD",
        screen: "13.6 inch",
        category: "MacBook",
        description: "Lightweight and powerful MacBook Air"
    },
    {
        id: 7,
        name: "Apple MacBook Pro 16 M2",
        price: 989.09,
        rating: 5.0,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKc0zZKY8aIfA363LhwG9GohKAmpgpql_D9FwK8b9K4mpf8TP63nqSbNpAae71wt9r1yQ&usqp=CAU",
        chip: "Apple M2 Max",
        battery: "20 hours",
        camera: "1080p FaceTime HD",
        screen: "16.2 inch",
        category: "MacBook",
        description: "High-performance MacBook Pro for professionals"
    },
    {
        id: 8,
        name: "Apple MacBook Air M1",
        price: 899.80,
        rating: 4.9,
        image: "https://симка.рф/upload/dev2fun.imagecompress/webp/iblock/25b/x0oc8jrk78dm2ogmpcd0lfj4enrr6x8u.webp",
        chip: "Apple M1",
        battery: "14 hours",
        camera: "720p FaceTime HD",
        screen: "13.3 inch",
        category: "MacBook",
        description: "Entry-level MacBook Air with excellent performance"
    },
    {
        id: 9,
        name: "ROG Strix G16 Gaming Laptop",
        price: 1799.99,
        rating: 4.8,
        image: "https://dlcdnwebimgs.asus.com/gain/14730014-9B03-4369-83EE-B668F348B5AA",
        chip: "Intel Core i9",
        battery: "4 hours",
        camera: "720p HD",
        screen: "16 inch",
        category: "Laptop",
        description: "High-end gaming laptop with top-tier performance"
    },
    {
        id: 10,
        name: "ROG Zephyrus G16",
        price: 2799.99,
        rating: 5.0,
        image: "https://dlcdnwebimgs.asus.com/gain/47612A1B-C984-4FCD-8311-3FC2AABF1DC6/w260/fwebp",
        chip: "Intel Core i9",
        battery: "6 hours",
        camera: "1080p Full HD",
        screen: "16 inch",
        category: "ROG",
        description: "Premium gaming laptop with advanced cooling"
    },
    {
        id: 11,
        name: "ROG Xbox Ally X",
        price: 990.3,
        rating: 5.0,
        image: "https://dist.contentdriver.com.au/asus/ROG-ALLY-X-2025-RC73XA-NH011W/images/hero-mobile.webp",
        chip: "AMD Ryzen Z1",
        battery: "8 hours",
        camera: "None",
        screen: "7 inch",
        category: "ROG",
        description: "Portable gaming handheld device"
    },
    {
        id: 12,
        name: "ROG Ally X (2024)",
        price: 969.01,
        rating: 4.5,
        image: "https://uk.store.asus.com/media/catalog/product/9/0/90NV00F1-M001B0-5.jpg?width=1000&height=450&store=en_UK&image-type=image",
        chip: "AMD Ryzen Z1 Extreme",
        battery: "9 hours",
        camera: "None",
        screen: "7 inch",
        category: "ROG",
        description: "Advanced gaming handheld with improved battery"
    },
    {
        id: 13,
        name: "Apple Watch Series 9",
        price: 399.99,
        rating: 4.8,
        image: "https://i5.walmartimages.com/seo/Apple-Watch-Series-9-With-Blood-Oxygen-GPS-41mm-Midnight-Aluminum-Case-with-Midnight-Sport-Band-S-M_b38485c6-7a6d-4858-abba-19fdf2df4080.a04077e77d6bcfc2a36158dbe6ca0acd.jpeg ",
        chip: "Apple S9",
        battery: "18 hours",
        features: "GPS, Heart Rate, ECG",
        screen: "1.9 inch",
        category: "smartwatch",
        description: "Advanced smartwatch with health monitoring features"
    },
    {
        id: 14,
        name: "Samsung Galaxy Watch 6",
        price: 299.99,
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/711f6KLsMaL._UF894,1000_QL80_.jpg",
        chip: "Exynos W930",
        battery: "40 hours",
        features: "GPS, Sleep Tracking, BIA",
        screen: "1.5 inch",
        category: "smartwatch",
        description: "Premium Android smartwatch with comprehensive health tracking"
    },
    {
        id: 15,
        name: "Fitbit Versa 4",
        price: 229.95,
        rating: 4.3,
        image: "https://m.media-amazon.com/images/I/61CZSoSnVPL._UF894,1000_QL80_.jpg",
        chip: "Fitbit OS",
        battery: "6+ days",
        features: "GPS, Active Zone Minutes, Sleep Score",
        screen: "1.58 inch",
        category: "smartwatch",
        description: "Fitness-focused smartwatch with long battery life"
    },
    {
        id: 16,
        name: "Apple iMac 24-inch",
        price: 1299.00,
        rating: 4.7,
        image: "https://www.mastertechkh.com/storage/products/RmVlq7is8ns0NrYhtuPKHna3JsGywu-metaaW1hYy0yNC1uby1pZC1ibHVlLXNlbGVjdGlvbi1oZXJvLTIwMjMxMC5qcGc=-.jpg",
        chip: "Apple M1",
        memory: "8GB RAM, 256GB SSD",
        screen: "24 inch 4.5K",
        ports: "2x Thunderbolt, 2x USB-C",
        category: "desktop",
        description: "All-in-one desktop with stunning 4.5K display"
    },
    {
        id: 17,
        name: "Dell XPS Desktop",
        price: 1499.99,
        rating: 4.5,
        image: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/page/franchise/xps-desktop-compact-design-1920x1440-mod-1-blk.png?fmt=png-alpha&wid=1920&hei=1440",
        chip: "Intel Core i7",
        memory: "16GB RAM, 1TB SSD",
        screen: "Not Included",
        ports: "USB-C, HDMI, DisplayPort",
        category: "desktop",
        description: "Powerful desktop computer for creative professionals"
    },
    {
        id: 18,
        name: "HP Pavilion Gaming Desktop",
        price: 899.99,
        rating: 4.2,
        image: "https://i5.walmartimages.com/seo/HP-Pavilion-Gaming-Desktop-Tower-Intel-Core-i5-9400F-NVIDIA-GeForce-GTX-1660Ti-8GB-RAM-256GB-SSD-690-0073w_a97b8cfe-d3ac-40d4-ad39-12da4a5fa70d_1.8861784f7ea8986566a1d276c02ff626.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF",
        chip: "AMD Ryzen 5",
        memory: "12GB RAM, 512GB SSD",
        screen: "Not Included",
        ports: "USB 3.0, HDMI, Ethernet",
        category: "desktop",
        description: "Gaming desktop with excellent performance for the price"
    },
    {
        id: 19,
        name: "iPhone 15 Pro",
        price: 999.00,
        rating: 4.9,
        image: "https://alephksa.com/cdn/shop/files/iPhone_15_Pro_Natural_Titanium_PDP_Image_Position-1__en-ME.jpg?v=1694758467&width=1445",
        chip: "A17 Pro",
        battery: "23 hours video",
        camera: "48MP Main, 12MP Ultra Wide",
        screen: "6.1 inch Super Retina XDR",
        category: "iphone",
        description: "Pro camera system. Strong and light titanium design."
    },
    {
        id: 20,
        name: "iPhone 15",
        price: 799.00,
        rating: 4.7,
        image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-pink?wid=2560&hei=1440&fmt=p-jpg&qlt=80&.v=1692846359318",
        chip: "A16 Bionic",
        battery: "20 hours video",
        camera: "48MP Main, 12MP Ultra Wide",
        screen: "6.1 inch Super Retina XDR",
        category: "iphone",
        description: "Dynamic Island. 48MP Main camera with 2x Telephoto."
    },
    {
        id: 21,
        name: "iPhone 14 Plus",
        price: 699.00,
        rating: 4.6,
        image: "https://m.media-amazon.com/images/I/61b7Ew7kjYL.jpg",
        chip: "A15 Bionic",
        battery: "26 hours video",
        camera: "12MP Dual Camera",
        screen: "6.7 inch Super Retina XDR",
        category: "iphone",
        description: "Big screen. Big battery life. Advanced dual-camera system."
    },
    {
        id: 22,
        name: "Samsung Galaxy S24 Ultra",
        price: 1299.99,
        rating: 4.8,
        image: "https://angkormeas.com/wp-content/uploads/2023/12/Pre_S24-Ultra_v1.jpg",
        chip: "Snapdragon 8 Gen 3",
        battery: "5000mAh",
        camera: "200MP Main, 50MP Telephoto",
        screen: "6.8 inch Dynamic AMOLED",
        category: "android",
        description: "Galaxy AI. 200MP camera. Titanium frame."
    },
    {
        id: 23,
        name: "Google Pixel 8 Pro",
        price: 999.00,
        rating: 4.7,
        image: "https://www.mobileciti.com.au/media/catalog/product/g/o/google-pixel-8-pro-5g-128gb-bay-5.jpg?width=1000&height=1320&store=mobileciti&image-type=image",
        chip: "Google Tensor G3",
        battery: "5050mAh",
        camera: "50MP Main, 48MP Ultra Wide",
        screen: "6.7 inch Super Actua Display",
        category: "android",
        description: "Powered by Google AI. Best-in-class camera."
    },
    {
        id: 24,
        name: "OnePlus 12",
        price: 799.99,
        rating: 4.6,
        image: "https://www.cityhub.co.ke/wp-content/uploads/2023/09/OnePlus-12-5G_b.jpg",
        chip: "Snapdragon 8 Gen 3",
        battery: "5400mAh",
        camera: "50MP Main, 64MP Periscope",
        screen: "6.82 inch Fluid AMOLED",
        category: "android",
        description: "Fast charging. Hasselblad camera. Premium performance."
    }
];

export const getAllProducts = () => {
    return ProductApi;
};

export const getProductById = (id) => {
    return ProductApi.find(product => product.id === parseInt(id));
};

export const getProductsByCategory = (category) => {
    return ProductApi.filter(product => product.category === category);
};

export default ProductApi;