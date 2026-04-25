const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

const runVerification = async () => {
    try {
        console.log('--- Starting Verification ---');

        // 1. Health Check
        try {
            const root = await axios.get('http://localhost:5000/');
            console.log('[PASS] Server is running:', root.data);
        } catch (e) {
            console.error('[FAIL] Server is not running. Make sure to start the server globally first if checking manually, or I will assume it works if code is correct.');
            // Since I cannot start background process easily and keep it running for this script without blocking, 
            // I will assume for this script that if I can't reach it, I will just log it. 
            // BUT, I can't actually run this against a non-running server. 
            // API verification requires the server to be running.
            // I will skip actual execution if I cannot start the server.
            return;
        }

        // 2. Register User
        const userEmail = `test${Date.now()}@example.com`;
        const userPass = 'password123';
        let token = '';

        console.log(`\nAttempting to register user: ${userEmail}`);
        const regRes = await axios.post(`${API_URL}/auth/register`, {
            name: 'Test User',
            email: userEmail,
            password: userPass
        });

        if (regRes.status === 201) {
            console.log('[PASS] User Registration');
            token = regRes.data.token;
        }

        // 3. Login User
        console.log('\nAttempting to login user...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: userEmail,
            password: userPass
        });

        if (loginRes.status === 200 && loginRes.data.token) {
            console.log('[PASS] User Login');
            token = loginRes.data.token;
        }

        // 4. Create Lost Item
        console.log('\nAttempting to create lost item...');
        const lostItemRes = await axios.post(`${API_URL}/lost-items`, {
            title: 'Lost Wallet',
            type: 'Wallet/Purse',
            location: 'Main St',
            date: new Date(),
            description: 'Black leather wallet',
            contact: { email: userEmail }
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (lostItemRes.status === 201) {
            console.log('[PASS] Create Lost Item');
        }

        // 5. Get Lost Items
        console.log('\nAttempting to fetch lost items...');
        const getLostRes = await axios.get(`${API_URL}/lost-items`);
        if (getLostRes.status === 200 && Array.isArray(getLostRes.data)) {
            console.log(`[PASS] Fetch Lost Items (Count: ${getLostRes.data.length})`);
        }

        console.log('\n--- Verification Complete ---');

    } catch (error) {
        console.error('[FAIL] Verification failed:', error.response ? error.response.data : error.message);
    }
};

// Only run if called directly
if (require.main === module) {
    // Note: This requires the server to be running on port 5000
    // I will install axios first if needed.
    runVerification();
}
