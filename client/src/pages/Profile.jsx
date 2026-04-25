import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiEdit, FiTrash2, FiMapPin, FiCalendar, FiLogOut, FiSave, FiX, FiFacebook, FiInstagram, FiTwitter, FiPhone, FiMail } from 'react-icons/fi';
import EditItemModal from '../components/EditItemModal';

const Profile = () => {
    const [user, setUser] = useState(null);
    const [activeTab, setActiveTab] = useState('lost'); // 'lost' or 'found'
    const [myLostItems, setMyLostItems] = useState([]);
    const [myFoundItems, setMyFoundItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingItem, setEditingItem] = useState(null);

    // Inline Profile Editing States
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [profileFormData, setProfileFormData] = useState({});
    const [profileLoading, setProfileLoading] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/login');
            return;
        }
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setProfileFormData({
            name: parsedUser.name || '',
            email: parsedUser.email || '',
            phone: parsedUser.phone || '',
            facebook: parsedUser.facebook || '',
            instagram: parsedUser.instagram || '',
            twitter: parsedUser.twitter || '',
        });
        fetchMyItems(parsedUser);
    }, [navigate]);

    const fetchMyItems = async (userData) => {
        setLoading(true);
        try {
            const token = userData.token;
            const headers = {
                'Authorization': `Bearer ${token}`
            };

            // Fetch My Lost Items
            const lostRes = await fetch(`http://localhost:5000/api/lost-items?user_id=${userData._id}`, { headers });
            const lostData = await lostRes.json();
            setMyLostItems(lostData);

            // Fetch My Found Items
            const foundRes = await fetch(`http://localhost:5000/api/found-items?user_id=${userData._id}`, { headers });
            const foundData = await foundRes.json();
            setMyFoundItems(foundData);

        } catch (error) {
            console.error("Error fetching items:", error);
        } finally {
            setLoading(false);
        }
    };



    const handleProfileChange = (e) => {
        setProfileFormData({ ...profileFormData, [e.target.name]: e.target.value });
    };

    const saveProfile = async () => {
        setProfileLoading(true);
        try {
            const token = user.token;
            const res = await fetch('http://localhost:5000/api/auth/profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(profileFormData)
            });

            if (res.ok) {
                const data = await res.json();
                const updatedUser = { ...data, token };
                localStorage.setItem('user', JSON.stringify(updatedUser));
                setUser(updatedUser);
                setIsEditingProfile(false);
                alert("Profile updated successfully!");
            } else {
                const errorData = await res.json();
                alert(errorData.message || 'Failed to update profile');
            }
        } catch (error) {
            console.error("Error updating profile:", error);
            alert("An error occurred");
        } finally {
            setProfileLoading(false);
        }
    };

    const handleDelete = async (id, type) => {
        if (!window.confirm("Are you sure you want to delete this item?")) return;

        try {
            const token = user.token;
            const url = `http://localhost:5000/api/${type === 'lost' ? 'lost-items' : 'found-items'}/${id}`;

            const res = await fetch(url, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (res.ok) {
                if (type === 'lost') {
                    setMyLostItems(prev => prev.filter(item => item.id !== id));
                } else {
                    setMyFoundItems(prev => prev.filter(item => item.id !== id));
                }
            } else {
                alert("Failed to delete item");
            }
        } catch (error) {
            console.error("Error deleting item:", error);
        }
    };

    const handleEdit = (item, type) => {
        setEditingItem({ ...item, itemCategory: type }); // itemCategory to distinguish in modal
    };

    const handleUpdateSuccess = () => {
        setEditingItem(null);
        fetchMyItems(user);
    };

    if (!user) return null;

    return (
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', minHeight: '80vh', fontFamily: "'Outfit', sans-serif" }}>

            {/* Profile Details Section */}
            <div style={{
                backgroundColor: 'white', padding: '2rem', borderRadius: '16px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', marginBottom: '3rem',
                position: 'relative'
            }}>
                {/* Edit Profile Button - Top Right of Card */}
                {!isEditingProfile && (
                    <button
                        onClick={() => setIsEditingProfile(true)}
                        style={{
                            position: 'absolute', top: '2rem', right: '2rem',
                            display: 'flex', alignItems: 'center', gap: '0.5rem',
                            padding: '0.5rem 1rem', backgroundColor: '#e0f2fe', color: '#0284c7',
                            border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600'
                        }}
                    >
                        <FiEdit /> Edit Profile
                    </button>
                )}

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '3rem', flexWrap: 'wrap' }}>
                    <div style={{
                        width: '120px', height: '120px', borderRadius: '50%', backgroundColor: '#0066ff', color: 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3.5rem', fontWeight: 'bold',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)', flexShrink: 0
                    }}>
                        {user.name.charAt(0).toUpperCase()}
                    </div>

                    <div style={{ flex: 1, minWidth: '300px' }}>
                        {isEditingProfile ? (
                            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) minmax(250px, 1fr)', gap: '1.5rem' }}>
                                {/* Left Column: Basic Info */}
                                <div>
                                    <h3 style={{ marginBottom: '1rem', color: '#374151', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem' }}>Basic Info</h3>
                                    <div className="form-group">
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#6b7280', fontSize: '0.9rem' }}>Name</label>
                                        <input type="text" name="name" value={profileFormData.name} onChange={handleProfileChange} className="form-input" />
                                    </div>
                                    <div className="form-group">
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#6b7280', fontSize: '0.9rem' }}>Email</label>
                                        <input type="email" name="email" value={profileFormData.email} onChange={handleProfileChange} className="form-input" />
                                    </div>
                                    <div className="form-group">
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#6b7280', fontSize: '0.9rem' }}>Phone</label>
                                        <input type="tel" name="phone" value={profileFormData.phone} onChange={handleProfileChange} className="form-input" />
                                    </div>
                                </div>

                                {/* Right Column: Socials */}
                                <div>
                                    <h3 style={{ marginBottom: '1rem', color: '#374151', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem' }}>Social Media</h3>
                                    <div className="form-group">
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#6b7280', fontSize: '0.9rem' }}>Facebook</label>
                                        <input type="text" name="facebook" value={profileFormData.facebook} onChange={handleProfileChange} className="form-input" placeholder="URL" />
                                    </div>
                                    <div className="form-group">
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#6b7280', fontSize: '0.9rem' }}>Instagram</label>
                                        <input type="text" name="instagram" value={profileFormData.instagram} onChange={handleProfileChange} className="form-input" placeholder="URL" />
                                    </div>
                                    <div className="form-group">
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#6b7280', fontSize: '0.9rem' }}>Twitter</label>
                                        <input type="text" name="twitter" value={profileFormData.twitter} onChange={handleProfileChange} className="form-input" placeholder="URL" />
                                    </div>
                                </div>

                                <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                    <button onClick={saveProfile} className="btn btn-primary" disabled={profileLoading} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <FiSave /> {profileLoading ? 'Saving...' : 'Save Changes'}
                                    </button>
                                    <button onClick={() => setIsEditingProfile(false)} className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <FiX /> Cancel
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', justifyContent: 'center' }}>
                                {/* Name */}
                                <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#111827', margin: 0 }}>{user.name}</h1>

                                {/* Row 1: Email and Phone */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap', color: '#4b5563' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                        <div style={{ background: '#f3f4f6', padding: '0.5rem', borderRadius: '50%', display: 'flex' }}><FiMail size={18} /></div>
                                        <span style={{ fontSize: '1.05rem' }}>{user.email}</span>
                                    </div>
                                    {user.phone && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                            <div style={{ background: '#f3f4f6', padding: '0.5rem', borderRadius: '50%', display: 'flex' }}><FiPhone size={18} /></div>
                                            <span style={{ fontSize: '1.05rem' }}>{user.phone}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Row 2: Social Media */}
                                {(user.facebook || user.instagram || user.twitter) && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '0.5rem' }}>
                                        {user.facebook && (
                                            <a href={user.facebook} target="_blank" rel="noopener noreferrer"
                                                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4b5563', textDecoration: 'none', transition: 'color 0.2s' }}
                                                onMouseOver={e => e.currentTarget.style.color = '#0066ff'}
                                                onMouseOut={e => e.currentTarget.style.color = '#4b5563'}>
                                                <FiFacebook size={24} />
                                            </a>
                                        )}
                                        {user.instagram && (
                                            <a href={user.instagram} target="_blank" rel="noopener noreferrer"
                                                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4b5563', textDecoration: 'none', transition: 'color 0.2s' }}
                                                onMouseOver={e => e.currentTarget.style.color = '#E1306C'}
                                                onMouseOut={e => e.currentTarget.style.color = '#4b5563'}>
                                                <FiInstagram size={24} />
                                            </a>
                                        )}
                                        {user.twitter && (
                                            <a href={user.twitter} target="_blank" rel="noopener noreferrer"
                                                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4b5563', textDecoration: 'none', transition: 'color 0.2s' }}
                                                onMouseOver={e => e.currentTarget.style.color = '#1DA1F2'}
                                                onMouseOut={e => e.currentTarget.style.color = '#4b5563'}>
                                                <FiTwitter size={24} />
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div style={{ marginBottom: '2rem', borderBottom: '1px solid #e5e7eb' }}>
                <button
                    onClick={() => setActiveTab('lost')}
                    style={{
                        padding: '1rem 2rem',
                        background: 'none',
                        borderBottom: activeTab === 'lost' ? '2px solid #0066ff' : 'none',
                        color: activeTab === 'lost' ? '#0066ff' : '#6b7280',
                        fontWeight: activeTab === 'lost' ? '600' : '400',
                        fontSize: '1.1rem'
                    }}
                >
                    My Lost Items
                </button>
                <button
                    onClick={() => setActiveTab('found')}
                    style={{
                        padding: '1rem 2rem',
                        background: 'none',
                        borderBottom: activeTab === 'found' ? '2px solid #0066ff' : 'none',
                        color: activeTab === 'found' ? '#0066ff' : '#6b7280',
                        fontWeight: activeTab === 'found' ? '600' : '400',
                        fontSize: '1.1rem'
                    }}
                >
                    My Found Items
                </button>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center' }}>Loading items...</div>
            ) : (
                <div className="items-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                    {(activeTab === 'lost' ? myLostItems : myFoundItems).map(item => (
                        <div key={item.id} className="item-card">
                            <div className="item-image-container">
                                <span style={{ position: 'absolute', top: '10px', right: '10px', fontSize: '0.75rem', backgroundColor: 'rgba(255, 255, 255, 0.95)', color: activeTab === 'lost' ? '#ef4444' : '#10b981', padding: '4px 12px', borderRadius: '20px', fontWeight: '600', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', zIndex: 10 }}>
                                    {activeTab === 'lost' ? 'Lost' : 'Found'}
                                </span>
                                <Link to={`/${activeTab === 'lost' ? 'lost-item' : 'found-item'}/${item.id}`} style={{ display: 'block', width: '100%', height: '100%' }}>
                                    <img
                                        src={item.image ? `http://localhost:5000/${item.image.replace(/\\/g, "/")}` : 'https://via.placeholder.com/300x200?text=No+Image'}
                                        alt={item.title}
                                        className="item-image"
                                        onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=Image+Error'; }}
                                    />
                                </Link>
                            </div>
                            <div className="item-details">
                                <Link to={`/${activeTab === 'lost' ? 'lost-item' : 'found-item'}/${item.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                    <h3 className="item-title">{item.title}</h3>
                                </Link>

                                <div className="item-meta">
                                    <div className="meta-row">
                                        <FiMapPin /> <span>{item.location}</span>
                                    </div>
                                    <div className="meta-row">
                                        <FiCalendar /> <span>{activeTab === 'lost' ? item.lost_date : item.date || item.found_date}</span>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                    <button
                                        onClick={() => handleEdit(item, activeTab)}
                                        style={{ flex: 1, padding: '0.6rem', backgroundColor: '#f3f4f6', color: '#1f2937', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}
                                    >
                                        <FiEdit /> Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(item.id, activeTab)}
                                        style={{ flex: 1, padding: '0.6rem', backgroundColor: '#fee2e2', color: '#ef4444', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}
                                    >
                                        <FiTrash2 /> Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {(activeTab === 'lost' ? myLostItems : myFoundItems).length === 0 && (
                        <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#6b7280', marginTop: '2rem' }}>You haven't posted any {activeTab} items yet.</p>
                    )}
                </div>
            )}

            {editingItem && (
                <EditItemModal
                    item={editingItem}
                    onClose={() => setEditingItem(null)}
                    onSuccess={handleUpdateSuccess}
                />
            )}
        </div>
    );
};

export default Profile;
