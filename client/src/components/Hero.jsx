import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="hero-section">
            <h1 className="hero-title">
                Find Lost Items & Return <br /> Found Items Globally
            </h1>
            <div className="hero-buttons">
                <Link to="/report-lost">
                    <button className="btn btn-primary">Report Lost Item</button>
                </Link>
                <Link to="/report-found">
                    <button className="btn btn-secondary">Report Found Item</button>
                </Link>
            </div>
        </section>
    );
};

export default Hero;
