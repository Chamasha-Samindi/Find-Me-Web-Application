const User = require('../models/User');
const dotenv = require('dotenv');
const path = require('path');
const bcrypt = require('bcryptjs');

dotenv.config({ path: path.join(__dirname, '../.env') });

const testRegister = async () => {
    try {
        console.log('Testing connection...');
        const userExists = await User.findByEmail('test@example.com');
        console.log('User check result:', userExists);

        if (userExists) {
            console.log('Test user already exists, skipping create.');
            process.exit(0);
        }

        console.log('Creating user...');
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);

        const userId = await User.create({
            name: 'Test User',
            email: 'test@example.com',
            password: hashedPassword,
            phone: '1234567890',
            socials: { facebook: 'fb', instagram: 'insta', twitter: 'tweet' }
        });

        console.log('User created with ID:', userId);
        process.exit(0);
    } catch (error) {
        console.error('Registration failed:', error);
        process.exit(1);
    }
};

testRegister();
