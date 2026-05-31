const mongoose = require('mongoose');

const ShopConfigSchema = new mongoose.Schema({
    shopName: { type: String, default: 'MilestoneHub' },
    shopPhone: { type: String, default: '+91 00000 00000' },
    shopAddress: { type: String, default: 'Your Business Address Here' },
    shopEmail: { type: String, default: 'support@business.com' },
}, { timestamps: true });

module.exports = mongoose.model('ShopConfig', ShopConfigSchema);
