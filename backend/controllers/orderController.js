const Order = require('../models/Order');

// Place Order
exports.placeOrder = async (req, res) => {
    const { orderItems, shippingAddress, totalPrice } = req.body;

    const order = new Order({
        user: req.user._id,
        orderItems,
        shippingAddress,
        totalPrice,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
};

// Get All Orders (Admin)
exports.getOrders = async (req, res) => {
    const orders = await Order.find({}).populate('user', 'name email');
    res.json(orders);
};
