const ShopConfig = require('../models/ShopConfig');

// @desc    Get Shop Config
// @route   GET /api/shop-config
exports.getShopConfig = async (req, res) => {
    try {
        let config = await ShopConfig.findOne();
        if (!config) {
            config = await ShopConfig.create({}); // Create default if none exists
        }
        res.json(config);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Update Shop Config
// @route   PUT /api/shop-config
exports.updateShopConfig = async (req, res) => {
    try {
        let config = await ShopConfig.findOne();
        if (!config) {
            config = await ShopConfig.create(req.body);
        } else {
            config = await ShopConfig.findByIdAndUpdate(config._id, req.body, { new: true });
        }
        res.json(config);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
