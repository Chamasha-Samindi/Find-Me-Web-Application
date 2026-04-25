import React from 'react';
import { FiMapPin, FiCalendar, FiPhone, FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const FoundItemCard = ({ item }) => {
    return (
        <div className="item-card">
            <div className="item-image-container" style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', top: '10px', right: '10px', fontSize: '0.75rem', backgroundColor: 'rgba(255, 255, 255, 0.95)', color: '#10b981', padding: '4px 12px', borderRadius: '20px', fontWeight: '600', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', zIndex: 10 }}>
                    {item.itemType}
                </span>
                {item.status === 'Handed Over' ? (
                    <span style={{ position: 'absolute', top: '10px', left: '10px', fontSize: '0.75rem', backgroundColor: '#10b981', color: 'white', padding: '4px 8px', borderRadius: '4px', fontWeight: '700', zIndex: 10 }}>
                        HANDED OVER
                    </span>
                ) : (
                    <span style={{ position: 'absolute', top: '10px', left: '10px', fontSize: '0.75rem', backgroundColor: '#f59e0b', color: 'white', padding: '4px 8px', borderRadius: '4px', fontWeight: '700', zIndex: 10 }}>
                        SEARCHING
                    </span>
                )}
                {item.image && (item.image.toLowerCase().endsWith('.pdf')) ? (
                    <div style={{ width: '100%', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f3f4f6', flexDirection: 'column', gap: '10px' }}>
                        <a href={`http://localhost:5000/${item.image.replace(/\\/g, "/")}`} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '5px', textDecoration: 'none', color: '#0066ff', fontWeight: 'bold' }}>
                            <FiFileText size={40} />
                            <span>View PDF</span>
                        </a>
                    </div>
                ) : (
                    <img
                        src={item.image ? `http://localhost:5000/${item.image.replace(/\\/g, "/")}` : 'https://via.placeholder.com/300x200?text=No+Image'}
                        alt={item.title}
                        className="item-image"
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=Image+Error'; }}
                    />
                )}
            </div>
            <div className="item-details">
                <h3 className="item-title" style={{ marginBottom: '0.2rem' }}>{item.title}</h3>
                <p className="item-description" style={{ fontSize: '0.9rem', color: '#6b7280', margin: '0.5rem 0', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {item.description}
                </p>

                <div className="item-meta">
                    <div className="meta-row">
                        <FiMapPin /> <span>{item.location}</span>
                    </div>
                    <div className="meta-row">
                        <FiCalendar /> <span>{item.date}</span>
                    </div>
                </div>

                {/* Contact Finder Section */}
                <div style={{ marginTop: '1rem', borderTop: '1px solid #f3f4f6', paddingTop: '0.8rem' }}>
                    <p style={{ fontSize: '0.8rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>Contact Finder:</p>
                    <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                        {item.contact?.phone && (
                            <a href={`tel:${item.contact.phone}`} style={{ color: '#4b5563', fontSize: '1.2rem', padding: '0.3rem', borderRadius: '50%', backgroundColor: '#f3f4f6' }} title="Call Finder">
                                <FiPhone />
                            </a>
                        )}
                        {item.contact?.social?.facebook && (
                            <a href={item.contact.social.facebook} target="_blank" rel="noopener noreferrer" style={{ color: '#1877f2', fontSize: '1.2rem' }} title="Facebook">
                                <FiFacebook />
                            </a>
                        )}
                        {item.contact?.social?.instagram && (
                            <a href={item.contact.social.instagram} target="_blank" rel="noopener noreferrer" style={{ color: '#e4405f', fontSize: '1.2rem' }} title="Instagram">
                                <FiInstagram />
                            </a>
                        )}
                        {item.contact?.social?.twitter && (
                            <a href={item.contact.social.twitter} target="_blank" rel="noopener noreferrer" style={{ color: '#1da1f2', fontSize: '1.2rem' }} title="Twitter">
                                <FiTwitter />
                            </a>
                        )}
                    </div>
                </div>

                <Link to={`/found-item/${item.id}`} style={{ display: 'block', marginTop: '1rem' }}>
                    <button className="btn btn-secondary" style={{ width: '100%', fontSize: '0.9rem', padding: '0.5rem' }}>View Details</button>
                </Link>
            </div>
        </div>
    );
};

export default FoundItemCard;
