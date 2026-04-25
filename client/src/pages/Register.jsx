import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPhone, FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        facebook: '',
        instagram: '',
        twitter: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (res.ok) {
                localStorage.setItem('user', JSON.stringify(data));
                alert('Registration Successful!');
                // Redirect logic can be added here, e.g., window.location.href = '/';
            } else {
                alert(data.message || 'Registration failed');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Something went wrong');
        }
    };

    return (
        <div className="report-lost-page" style={{ justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 80px)' }}>
            <div className="form-container" style={{ backgroundColor: 'white', padding: '3rem', borderRadius: '16px', maxWidth: '600px', width: '100%', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                <h1 className="page-title" style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>Create Account</h1>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input type="text" id="name" value={formData.name} onChange={handleChange} className="form-input" placeholder="Your Name" required />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label htmlFor="email">Email Address</label>
                            <input type="email" id="email" value={formData.email} onChange={handleChange} className="form-input" placeholder="email@example.com" required />
                        </div>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label htmlFor="phone">Phone Number <span style={{ fontSize: '0.8rem', color: '#666' }}>(For lost item contact)</span></label>
                            <div style={{ position: 'relative' }}>
                                <input type="tel" id="phone" value={formData.phone} onChange={handleChange} className="form-input" placeholder="+1 (555) 000-0000" />
                                <FiPhone style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                            </div>
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" value={formData.password} onChange={handleChange} className="form-input" placeholder="Create a password" required />
                    </div>

                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', marginTop: '1.5rem', color: '#374151' }}>Social Media (Optional)</h3>
                    <p style={{ fontSize: '0.9rem', color: '#6b7280', marginBottom: '1rem' }}>Add links so finders can message you directly.</p>

                    <div className="form-group">
                        <div style={{ position: 'relative' }}>
                            <input type="text" id="facebook" value={formData.facebook} onChange={handleChange} className="form-input" placeholder="Facebook Profile Link" style={{ paddingLeft: '2.5rem' }} />
                            <FiFacebook style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#1877f2' }} />
                        </div>
                    </div>

                    <div className="form-group">
                        <div style={{ position: 'relative' }}>
                            <input type="text" id="instagram" value={formData.instagram} onChange={handleChange} className="form-input" placeholder="Instagram Username/Link" style={{ paddingLeft: '2.5rem' }} />
                            <FiInstagram style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#e4405f' }} />
                        </div>
                    </div>

                    <div className="form-group">
                        <div style={{ position: 'relative' }}>
                            <input type="text" id="twitter" value={formData.twitter} onChange={handleChange} className="form-input" placeholder="Twitter/X Handle" style={{ paddingLeft: '2.5rem' }} />
                            <FiTwitter style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#1da1f2' }} />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', marginTop: '1rem' }}>
                        Register
                    </button>
                </form>

                <div style={{ marginTop: '1.5rem', textAlign: 'center', color: '#666' }}>
                    <p>Already have an account? <Link to="/login" style={{ color: '#0066ff', fontWeight: '600' }}>Login</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Register;
