const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const products = [
    {
        name: 'Apple MacBook Pro 16" (M2 Pro, Space Gray)',
        price: 2499,
        description: 'Supercharged by M2 Pro, this 16-inch MacBook Pro delivers exceptional performance for demanding workflows.',
        image: 'https://m.media-amazon.com/images/I/61aUBxqc5PL._AC_SL1500_.jpg',
        category: 'Laptops',
        countInStock: 8,
    },
    {
        name: 'Sony WH-1000XM5 Wireless Headphones - Black',
        price: 348,
        description: 'Industry-leading noise cancellation. Two processors control eight microphones for unprecedented sound quality.',
        image: '/images/sony_headphones.png',
        category: 'Audio',
        countInStock: 14,
    },
    {
        name: 'Apple iPhone 14 Pro - Deep Purple (128GB)',
        price: 999,
        description: 'Features Dynamic Island, a magical new way to interact with iPhone, and a 48MP Main camera for pro-level detail.',
        image: 'https://m.media-amazon.com/images/I/71yzJoE7WlL._AC_SL1500_.jpg',
        category: 'Phones',
        countInStock: 25,
    },
    {
        name: 'Samsung Galaxy Watch 5 (44mm, Sapphire)',
        price: 279,
        description: 'Track your health and wellness goals right from your wrist. Features advanced sleep tracking and body composition analysis.',
        image: '/images/galaxy_watch.png',
        category: 'Wearables',
        countInStock: 30,
    },
    {
        name: 'Keychron K2 Wireless Mechanical Keyboard',
        price: 99,
        description: 'A tactile 75% layout RGB mechanical keyboard designed to maximize your productivity. Excellent for Mac and Windows.',
        image: '/images/keychron_keyboard.png',
        category: 'Accessories',
        countInStock: 50,
    },
    {
        name: 'Logitech MX Master 3S Wireless Mouse',
        price: 99,
        description: 'Advanced ergonomic mouse featuring Quiet Clicks and an 8K DPI track-on-glass sensor. The ultimate tool for creators.',
        image: '/images/logitech_mouse.png',
        category: 'Accessories',
        countInStock: 40,
    }
];

const importData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected for seeding.');
        await Product.deleteMany();
        await Product.insertMany(products);
        console.log('Data Imported successfully with specific product images!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

importData();
