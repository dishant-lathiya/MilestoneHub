const Order = require('../models/Order');
const Product = require('../models/Product');
const Customer = require('../models/Customer');
const Transaction = require('../models/Transaction');

exports.getOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate('customer', 'name email phone')
            .populate('createdBy', 'name')
            .sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        console.error('Error fetching orders:', err);
        res.status(500).json({ message: err.message });
    }
};

exports.createOrder = async (req, res) => {
    let { customer, customerName, newCustomer, products, totalAmount, expectedDeliveryDate, status } = req.body;
    console.log('Received Order Request:', req.body);

    try {
        // 1. Handle New Customer Creation
        if (newCustomer && !customer) {
            const createdCust = new Customer({
                name: newCustomer.name,
                phone: newCustomer.phone,
                email: newCustomer.email,
                address: newCustomer.address,
                totalPurchases: totalAmount // Initialize with this purchase
            });
            const savedCust = await createdCust.save();
            customer = savedCust._id;
            customerName = savedCust.name;
        } else if (customer) {
            // Update existing customer total purchases
            await Customer.findByIdAndUpdate(customer, {
                $inc: { totalPurchases: totalAmount }
            });
        }

        // 2. Validate Stock First
        for (const item of products) {
            const product = await Product.findById(item.product);
            if (!product) throw new Error(`Product ${item.name} not found`);
            if (product.quantity < item.quantity) {
                throw new Error(`Insufficient stock for ${product.name}. Available: ${product.quantity}`);
            }
        }

        // 3. Determine Status
        let orderStatus = status;
        if (!orderStatus) {
            // If delivery date is in the future (tomorrow or later), set to Pending.
            // Otherwise (today or null), set to Completed (immediate sale).
            if (expectedDeliveryDate) {
                const delivery = new Date(expectedDeliveryDate);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                if (delivery > today) {
                    orderStatus = 'Pending';
                } else {
                    orderStatus = 'Completed';
                }
            } else {
                orderStatus = 'Completed';
            }
        }

        // 4. Create Order
        const newOrder = new Order({
            customer,
            customerName,
            products,
            totalAmount,
            expectedDeliveryDate,
            status: orderStatus,
            createdBy: req.user.id
        });
        const savedOrder = await newOrder.save();

        // 5. Update Stock & Create Transactions
        for (const item of products) {
            const product = await Product.findById(item.product);

            product.quantity -= item.quantity;
            await product.save();

            // Create Transaction Record
            await Transaction.create({
                type: 'OUT',
                product: product._id,
                quantity: item.quantity,
                totalAmount: item.price * item.quantity,
                relatedOrder: savedOrder._id
            });
        }

        console.log('Order Processed Successfully:', savedOrder._id);
        res.status(201).json(savedOrder);
    } catch (err) {
        console.error('Order Processing Failed:', err.message);
        res.status(400).json({ message: err.message });
    }
};

exports.updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!order) return res.status(404).json({ message: 'Order not found' });
        res.json(order);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
