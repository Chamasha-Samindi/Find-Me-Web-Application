const axios = require('axios');

const testRegister = async () => {
    try {
        console.log('Attempting to register via HTTP...');
        const res = await axios.post('http://localhost:5000/api/auth/register', {
            name: 'Http Test User',
            email: 'http_test_' + Date.now() + '@example.com',
            password: 'password123',
            phone: '1231231234'
        });
        console.log('Response Status:', res.status);
        console.log('Response Data:', res.data);
    } catch (error) {
        if (error.response) {
            console.error('Server responded with error:', error.response.status, error.response.data);
        } else if (error.request) {
            console.error('No response received (Server likely down or wrong port):', error.message);
        } else {
            console.error('Error setting up request:', error.message);
        }
    }
};

testRegister();
