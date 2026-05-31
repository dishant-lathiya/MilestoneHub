const Product = require('../models/Product');
const Order = require('../models/Order');

exports.getNotifications = async (req, res) => {
    try {
        const notifications = [];

        // 1. Check for Low Stock Products
        const lowStockProducts = await Product.find({
            $expr: { $lte: ["$quantity", "$lowStockThreshold"] }
        }).limit(5);

        lowStockProducts.forEach(product => {
            notifications.push({
                type: 'warning',
                title: 'Low Stock Alert',
                message: `${product.name} is running low (${product.quantity} left).`,
                time: product.updatedAt || new Date(),
                link: `/products/edit/${product._id}`
            });
        });

        // 2. Check for Pending Orders (Recent)
        const pendingOrders = await Order.find({ status: 'Pending' })
            .sort({ createdAt: -1 })
            .limit(5);

        pendingOrders.forEach(order => {
            notifications.push({
                type: 'info',
                title: 'New Order Received',
                message: `Order #${order._id.toString().slice(-6)} needs processing.`,
                time: order.createdAt,
                link: '/orders'
            });
        });

        // Sort by time (newest first)
        notifications.sort((a, b) => new Date(b.time) - new Date(a.time));

        res.json(notifications);
    } catch (error) {
        console.error('Notification Error:', error);
        res.status(500).json({ message: 'Error fetching notifications' });
    }
};
