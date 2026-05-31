const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/inventory_db');
        console.log('Connected to MongoDB for seeding...');

        const adminExists = await User.findOne({ email: 'admin@system.com' });

        if (adminExists) {
            adminExists.password = '123';
            await adminExists.save();
            console.log('Admin user already exists. Password has been reset to 123.');
        } else {
            const adminUser = new User({
                name: 'System Admin',
                email: 'admin@system.com',
                password: '123',
                role: 'admin'
            });

            await adminUser.save();
            console.log('Admin user created successfully!');
            console.log('Email: admin@system.com');
            console.log('Password: 123');
        }

        mongoose.connection.close();
        process.exit();
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedAdmin();
