require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Sale = require('./models/Sale');
const bcrypt = require('bcryptjs');

const seedDB = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    
    // Clear existing data
    await User.deleteMany({});
    await Sale.deleteMany({});

    // 1. Create Admin
    const hashedAdminPW = await bcrypt.hash('admin123', 10);
    await User.create({ username: 'admin', password: hashedAdminPW, role: 'admin', isActive: true });

    // 2. Create Sample Users (for sign-up metrics)
    const users = [
        { username: 'user1', password: await bcrypt.hash('pw123', 10), role: 'user', isActive: true, createdAt: new Date('2025-10-01') },
        { username: 'user2', password: await bcrypt.hash('pw123', 10), role: 'user', isActive: true, createdAt: new Date('2025-10-15') },
        { username: 'user3', password: await bcrypt.hash('pw123', 10), role: 'user', isActive: true, createdAt: new Date('2025-11-01') },
        { username: 'user4', password: await bcrypt.hash('pw123', 10), role: 'user', isActive: false, createdAt: new Date('2025-11-15') },
        { username: 'user5', password: await bcrypt.hash('pw123', 10), role: 'user', isActive: true, createdAt: new Date('2025-12-01') },
        { username: 'user6', password: await bcrypt.hash('pw123', 10), role: 'user', isActive: true, createdAt: new Date('2025-12-10') }
    ];
    await User.insertMany(users);

    // 3. Create Sample Sales (for sales metrics across months)
    const sales = [
        { amount: 150, category: 'Software', date: new Date('2025-10-05') },
        { amount: 200, category: 'Hardware', date: new Date('2025-10-15') },
        { amount: 300, category: 'Service', date: new Date('2025-10-25') },
        { amount: 250, category: 'Software', date: new Date('2025-11-05') },
        { amount: 450, category: 'Hardware', date: new Date('2025-11-15') },
        { amount: 100, category: 'Service', date: new Date('2025-11-25') },
        { amount: 350, category: 'Software', date: new Date('2025-12-05') },
        { amount: 400, category: 'Hardware', date: new Date('2025-12-10') },
        { amount: 280, category: 'Service', date: new Date('2025-12-15') }
    ];
    await Sale.insertMany(sales);

    console.log('Database Seeded Successfully!');
    console.log('Admin credentials: username=admin, password=admin123');
    process.exit();
};

seedDB();