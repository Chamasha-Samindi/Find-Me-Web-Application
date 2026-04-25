import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiMapPin, FiCalendar, FiPhone, FiFacebook, FiInstagram, FiTwitter, FiFileText, FiArrowLeft } from 'react-icons/fi';
import CommentSection from '../components/CommentSection';

const FoundItemDetails = () => {
    const { id } = useParams();
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchItem = async () => {
            try {
                const res = await fetch(`http://localhost:5000/api/found-items/${id}`);
                const data = await res.json();
                setItem(data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching item:", error);
                setLoading(false);
            }
        };

        fetchItem();
    }, [id]);

    if (loading) return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>;
    if (!item) return <div style={{ textAlign: 'center', padding: '2rem' }}>Item not found</div>;

    return (
        <div style={{ backgroundColor: '#f0f2f5', minHeight: 'calc(100vh - 80px)', padding: '2rem' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <Link to="/found-items" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', textDecoration: 'none', color: '#6b7280' }}>
                    <FiArrowLeft /> Back to Found Items
                </Link>

                <div style={{ backgroundColor: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                    <div style={{ position: 'relative', height: '400px', backgroundColor: '#e5e7eb' }}>
                        <span style={{ position: 'absolute', top: '20px', right: '20px', backgroundColor: 'rgba(255, 255, 255, 0.95)', color: '#10b981', padding: '6px 16px', borderRadius: '30px', fontWeight: '700', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', zIndex: 10 }}>
                            {item.itemType}
                        </span>
                        {item.status === 'Handed Over' ? (
                            <span style={{ position: 'absolute', top: '20px', left: '20px', fontSize: '0.9rem', backgroundColor: '#10b981', color: 'white', padding: '6px 12px', borderRadius: '6px', fontWeight: '700', zIndex: 10 }}>
                                HANDED OVER
                            </span>
                        ) : (
                            <span style={{ position: 'absolute', top: '20px', left: '20px', fontSize: '0.9rem', backgroundColor: '#f59e0b', color: 'white', padding: '6px 12px', borderRadius: '6px', fontWeight: '700', zIndex: 10 }}>
                                SEARCHING
                            </span>
                        )}

                        {item.image && (item.image.toLowerCase().endsWith('.pdf')) ? (
                            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f3f4f6', flexDirection: 'column', gap: '15px' }}>
                                <FiFileText size={80} color="#6b7280" />
                                <a href={`http://localhost:5000/${item.image.replace(/\\/g, "/")}`} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: 'white', backgroundColor: '#0066ff', padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold' }}>
                                    View PDF Document
                                </a>
                            </div>
                        ) : (
                            <img
                                src={item.image ? `http://localhost:5000/${item.image.replace(/\\/g, "/")}` : 'https://via.placeholder.com/800x400?text=No+Image'}
                                alt={item.title}
                                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                onError={(e) => { e.target.src = 'https://via.placeholder.com/800x400?text=Image+Error'; }}
                            />
                        )}
                    </div>

                    <div style={{ padding: '2rem' }}>
                        <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#111827' }}>{item.title}</h1>

                        <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', color: '#6b7280' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <FiMapPin /> <span>{item.location}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <FiCalendar /> <span>{item.date}</span>
                            </div>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: '#374151' }}>Description</h3>
                            <p style={{ color: '#4b5563', lineHeight: '1.6' }}>{item.description}</p>
                        </div>

                        <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: '#374151' }}>Contact Finder</h3>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                {item.contact?.phone && (
                                    <a href={`tel:${item.contact.phone}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#f3f4f6', padding: '0.8rem 1.2rem', borderRadius: '8px', textDecoration: 'none', color: '#4b5563', fontWeight: '600' }}>
                                        <FiPhone /> {item.contact.phone}
                                    </a>
                                )}
                                {item.contact?.social?.facebook && (
                                    <a href={item.contact.social.facebook} target="_blank" rel="noopener noreferrer" style={{ color: '#1877f2', fontSize: '1.5rem' }} title="Facebook">
                                        <FiFacebook />
                                    </a>
                                )}
                                {item.contact?.social?.instagram && (
                                    <a href={item.contact.social.instagram} target="_blank" rel="noopener noreferrer" style={{ color: '#e4405f', fontSize: '1.5rem' }} title="Instagram">
                                        <FiInstagram />
                                    </a>
                                )}
                                {item.contact?.social?.twitter && (
                                    <a href={item.contact.social.twitter} target="_blank" rel="noopener noreferrer" style={{ color: '#1da1f2', fontSize: '1.5rem' }} title="Twitter">
                                        <FiTwitter />
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <CommentSection itemId={id} itemType="found" />

            </div>
        </div>
    );
};

export default FoundItemDetails;
