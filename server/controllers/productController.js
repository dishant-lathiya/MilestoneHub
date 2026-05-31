const Product = require('../models/Product');
const Transaction = require('../models/Transaction');

// @desc    Get all products
// @route   GET /api/products
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Get single product
// @route   GET /api/products/:id
exports.getProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Create a product
// @route   POST /api/products
exports.createProduct = async (req, res) => {
    const { name, sku, category, price, quantity, lowStockThreshold, supplier, description } = req.body;

    try {
        const newProduct = new Product({
            name,
            sku,
            category,
            price,
            quantity,
            lowStockThreshold,
            supplier,
            description
        });

        const savedProduct = await newProduct.save();

        // Create initial stock transaction
        if (quantity > 0) {
            await Transaction.create({
                type: 'IN',
                product: savedProduct._id,
                quantity: quantity,
                totalAmount: quantity * price
            });
        }

        res.status(201).json(savedProduct);
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ message: 'SKU must be unique' });
        }
        res.status(400).json({ message: err.message });
    }
};

// @desc    Update a product
// @route   PUT /api/products/:id
exports.updateProduct = async (req, res) => {
    try {
        const { quantity } = req.body;
        const product = await Product.findById(req.params.id);

        if (!product) return res.status(404).json({ message: 'Product not found' });

        // Check for stock increase (Supply Received)
        if (quantity !== undefined && quantity > product.quantity) {
            const diff = quantity - product.quantity;
            await Transaction.create({
                type: 'IN',
                product: product._id,
                quantity: diff,
                totalAmount: diff * product.price // Using current price as proxy for cost
            });
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        res.json(updatedProduct);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json({ message: 'Product deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Get Dashboard Stats
// @route   GET /api/products/stats/dashboard
exports.getDashboardStats = async (req, res) => {
    try {
        const totalProducts = await Product.countDocuments();
        const lowStockCount = await Product.countDocuments({
            $expr: { $lte: ["$quantity", "$lowStockThreshold"] }
        });

        // Calculate total value of inventory
        const inventoryValue = await Product.aggregate([
            { $group: { _id: null, total: { $sum: { $multiply: ["$price", "$quantity"] } } } }
        ]);

        // Get categories with count (for future charts)
        const categoryStats = await Product.aggregate([
            { $group: { _id: "$category", count: { $sum: 1 } } }
        ]);

        // Get Recent Transactions
        const recentTransactions = await require('../models/Transaction').find()
            .populate('product', 'name')
            .sort({ createdAt: -1 })
            .limit(5);

        res.json({
            totalProducts,
            lowStockCount,
            inventoryValue: inventoryValue[0]?.total || 0,
            categoryStats,
            recentTransactions
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
