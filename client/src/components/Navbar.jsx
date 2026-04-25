import React, { useState, useEffect } from 'react';
import { BsGlobe, BsPersonCircle } from 'react-icons/bs';
import { FiLogOut } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="logo-section">
                    <BsGlobe className="logo-icon" />
                    <span className="logo-text">Find Me</span>
                </Link>
                <ul className="nav-links">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/lost-items">Lost Item</Link></li>
                    <li><Link to="/found-items">Found Item</Link></li>
                    {user ? (
                        <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                <BsPersonCircle size={20} />
                                <span>{user.name}</span>
                            </Link>
                            <button
                                onClick={handleLogout}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                                    padding: '0.5rem 1rem', backgroundColor: '#fee2e2', color: '#ef4444',
                                    border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600',
                                    marginLeft: '2.5rem'
                                }}
                            >
                                <FiLogOut /> Logout
                            </button>
                        </li>
                    ) : (
                        <li><Link to="/login">Login</Link></li>
                    )}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
