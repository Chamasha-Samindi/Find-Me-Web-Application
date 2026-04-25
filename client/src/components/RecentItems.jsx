import React, { useState, useEffect } from 'react';
import { FiMapPin, FiCalendar, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const RecentItems = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRecentItems = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/found-items?limit=5');
                const data = await res.json();
                setItems(data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching recent items:", error);
                setLoading(false);
            }
        };

        fetchRecentItems();
    }, []);

    if (loading) return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading recent items...</div>;

    return (
        <section className="recent-items-section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 className="section-title" style={{ marginBottom: 0 }}>Recently Found Items</h2>
                <Link to="/found-items" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#0066ff', fontWeight: '600', textDecoration: 'none' }}>
                    View All <FiArrowRight />
                </Link>
            </div>

            {items.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#6b7280' }}>No recent items found.</p>
            ) : (
                <div className="items-grid">
                    {items.map(item => (
                        <div key={item.id} className="item-card">
                            <div className="item-image-container">
                                <span style={{ position: 'absolute', top: '10px', right: '10px', fontSize: '0.75rem', backgroundColor: 'rgba(255, 255, 255, 0.95)', color: '#10b981', padding: '4px 12px', borderRadius: '20px', fontWeight: '600', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', zIndex: 10 }}>
                                    {item.itemType}
                                </span>
                                <img
                                    src={item.image ? `http://localhost:5000/${item.image.replace(/\\/g, "/")}` : 'https://via.placeholder.com/300x200?text=No+Image'}
                                    alt={item.title}
                                    className="item-image"
                                    onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=Image+Error'; }}
                                />
                            </div>
                            <div className="item-details">
                                <h3 className="item-title">{item.title}</h3>

                                <div className="item-meta">
                                    <div className="meta-row">
                                        <FiMapPin /> <span>{item.location}</span>
                                    </div>
                                    <div className="meta-row">
                                        <FiCalendar /> <span>{item.date}</span>
                                    </div>
                                </div>

                                <Link to={`/found-item/${item.id}`} style={{ display: 'block', marginTop: '1rem' }}>
                                    <button className="btn btn-secondary" style={{ width: '100%', fontSize: '0.9rem', padding: '0.5rem' }}>View Details</button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
};

export default RecentItems;
