import React, { useState } from 'react';
import { FiUploadCloud, FiImage } from 'react-icons/fi';
import './ValidateOwnership.css'; // Reusing styles
import itemTypeList from '../data/itemTypeList';

const ReportFound = () => {
    const [itemName, setItemName] = useState('');
    const [itemType, setItemType] = useState('');
    const [location, setLocation] = useState('');
    const [date, setDate] = useState('');
    const [image, setImage] = useState(null);

    return (
        <div style={{ backgroundColor: '#f0f2f5', minHeight: 'calc(100vh - 80px)', padding: '2rem' }}>
            <h1 className="page-title" style={{ textAlign: 'center', marginBottom: '2rem', color: '#0066ff' }}>Report Found Item</h1>

            <div style={{ display: 'flex', gap: '2rem', maxWidth: '1200px', margin: '0 auto', flexWrap: 'wrap' }}>

                {/* Left Side: Item Details */}
                <div style={{ flex: 1, backgroundColor: 'white', padding: '2rem', borderRadius: '16px', minWidth: '350px' }}>
                    <h2 className="section-header" style={{ marginTop: 0 }}>Item Details</h2>

                    <div className="form-group">
                        <label htmlFor="itemType">Item Type</label>
                        <select
                            id="itemType"
                            value={itemType}
                            onChange={(e) => setItemType(e.target.value)}
                            className="form-input"
                            style={{ backgroundColor: 'white' }}
                        >
                            <option value="" disabled>Select Item Type</option>
                            {itemTypeList.map((type, index) => (
                                <option key={index} value={type}>{type}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="itemName">Item Name (e.g. Brand/Model)</label>
                        <input
                            type="text"
                            id="itemName"
                            value={itemName}
                            onChange={(e) => setItemName(e.target.value)}
                            className="form-input"
                            placeholder="e.g. Blue Jansport Backpack"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="location">Found Location</label>
                        <input
                            type="text"
                            id="location"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="form-input"
                            placeholder="e.g. Bench near Main St. Entrance"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="date">Found Date</label>
                        <input
                            type="date"
                            id="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="form-input"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            className="form-input"
                            rows="4"
                            placeholder="Describe the item (color, condition, distinct features)..."
                            style={{ resize: 'vertical' }}
                        ></textarea>
                    </div>

                </div>

                {/* Right Side: Image Upload */}
                <div style={{ flex: 1, backgroundColor: 'white', padding: '2rem', borderRadius: '16px', minWidth: '350px', display: 'flex', flexDirection: 'column' }}>
                    <h2 className="section-header" style={{ marginTop: 0 }}>Item Image</h2>
                    <p className="upload-desc" style={{ marginBottom: '2rem' }}>Upload a clear photo of the item to help the owner identify it.</p>

                    <div className="file-upload-box" style={{ marginTop: '1rem', flexDirection: 'column', textAlign: 'center', gap: '1rem', flex: 1, justifyContent: 'center', minHeight: '300px' }}>
                        <FiImage size={48} color="#6b7280" />
                        <div>
                            <p style={{ fontWeight: 600, fontSize: '1.1rem' }}>Upload Item Photo</p>
                            <p style={{ fontSize: '0.9rem', color: '#9ca3af' }}>JPG, PNG, PDF supported</p>
                        </div>
                        <label htmlFor="image-upload" className="browse-btn" style={{ fontSize: '1rem', padding: '0.8rem 2rem', cursor: 'pointer', backgroundColor: '#e5e7eb', borderRadius: '8px', border: 'none' }}>
                            Browse Photos
                        </label>
                        <input
                            id="image-upload"
                            type="file"
                            onChange={(e) => setImage(e.target.files[0])}
                            style={{ display: 'none' }}
                        />
                        {image && <p style={{ marginTop: '0.5rem', fontWeight: 'bold', color: '#10b981' }}>Selected: {image.name}</p>}
                    </div>

                    <button
                        className="btn btn-primary"
                        style={{ width: '100%', marginTop: '2rem', padding: '1rem', fontSize: '1.1rem', backgroundColor: '#10b981', borderColor: '#10b981' }}
                        onClick={async () => {
                            const userStr = localStorage.getItem('user');
                            if (!userStr) {
                                alert('Please login to report an item');
                                window.location.href = '/login';
                                return;
                            }
                            const user = JSON.parse(userStr);

                            try {
                                const formData = new FormData();
                                formData.append('title', itemName);
                                formData.append('type', itemType);
                                formData.append('location', location);
                                formData.append('date', date);
                                formData.append('description', document.getElementById('description').value);
                                formData.append('contact', JSON.stringify({ email: user.email }));
                                if (image) {
                                    formData.append('image', image);
                                }

                                const res = await fetch('http://localhost:5000/api/found-items', {
                                    method: 'POST',
                                    headers: {
                                        'Authorization': `Bearer ${user.token}`
                                    },
                                    body: formData
                                });

                                if (res.ok) {
                                    alert('Item reported successfully!');
                                    window.location.href = '/found-items';
                                } else {
                                    const err = await res.json();
                                    alert(err.message || 'Error reporting item');
                                }
                            } catch (error) {
                                console.error(error);
                                alert('Error reported item');
                            }
                        }}
                    >
                        Submit Found Report
                    </button>

                </div>

            </div>
        </div>
    );
};

export default ReportFound;
