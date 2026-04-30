const Product = require('../models/Product');

// Add Product (Admin)
exports.addProduct = async (req, res) => {
    const { name, price, description, image, category, countInStock } = req.body;

    const product = new Product({
        name,
        price,
        description,
        image,
        category,
        countInStock,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
};

// Get All Products (User)
exports.getProducts = async (req, res) => {
    const products = await Product.find({});
    res.json(products);
};
