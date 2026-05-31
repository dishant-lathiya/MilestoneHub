const mongoose = require('mongoose');
const ShopConfig = require('./models/ShopConfig');
require('dotenv').config();

const updateBranding = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/inventory_db');
        console.log('Connected to MongoDB...');

        const result = await ShopConfig.updateOne({}, { shopName: 'MilestoneHub' });
        if (result.modifiedCount > 0) {
            console.log('Successfully updated shop name to MilestoneHub in database.');
        } else {
            console.log('Shop name was already updated or no config found.');
        }

        mongoose.connection.close();
        process.exit();
    } catch (error) {
        console.error('Error updating branding:', error);
        process.exit(1);
    }
};

updateBranding();
