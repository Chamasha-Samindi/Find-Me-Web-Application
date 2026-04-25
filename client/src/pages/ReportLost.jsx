import React, { useState } from 'react';
import { FiUploadCloud, FiHelpCircle, FiFileText } from 'react-icons/fi';
import './ValidateOwnership.css'; // Reusing styles for consistent input fields

import itemTypeList from '../data/itemTypeList';

const ReportLost = () => {
    const [itemName, setItemName] = useState('');
    const [itemType, setItemType] = useState('');
    const [location, setLocation] = useState('');
    const [date, setDate] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(null);

    const handleSubmit = async () => {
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
            formData.append('description', description);
            formData.append('contact', JSON.stringify({ email: user.email }));
            if (image) {
                formData.append('image', image);
            }

            const res = await fetch('http://localhost:5000/api/lost-items', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${user.token}`
                },
                body: formData
            });

            if (res.ok) {
                alert('Item reported successfully!');
                window.location.href = '/lost-items';
            } else {
                const err = await res.json();
                alert(err.message || 'Error reporting item');
            }
        } catch (error) {
            console.error(error);
            alert('Error reported item');
        }
    };

    return (
        <div style={{ backgroundColor: '#f0f2f5', minHeight: 'calc(100vh - 80px)', padding: '2rem' }}>
            <h1 className="page-title" style={{ textAlign: 'center', marginBottom: '2rem' }}>Report Your Lost Item</h1>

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
                        <label htmlFor="itemName">Item Name</label>
                        <input
                            type="text"
                            id="itemName"
                            value={itemName}
                            onChange={(e) => setItemName(e.target.value)}
                            className="form-input"
                            placeholder="e.g. iPhone 13 Pro"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="location">Lost Location</label>
                        <input
                            type="text"
                            id="location"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="form-input"
                            placeholder="e.g. Central Park"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="date">Lost Date</label>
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
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="form-input"
                            rows="4"
                            placeholder="Provide detailed description..."
                            style={{ resize: 'vertical' }}
                        ></textarea>
                    </div>

                </div>

                {/* Right Side: Owner Validation */}
                <div style={{ flex: 1, backgroundColor: 'white', padding: '2rem', borderRadius: '16px', minWidth: '350px' }}>
                    <h2 className="section-header" style={{ marginTop: 0 }}>Proof of Ownership</h2>
                    <p className="upload-desc" style={{ marginBottom: '2rem' }}>To verify your claim, please provide proof of ownership details.</p>

                    <div className="input-group">
                        <input type="text" className="input-with-icon" placeholder="Serial Number / IMEI" />
                        <FiHelpCircle className="input-question-mark" />
                    </div>

                    <div className="input-group">
                        <input type="text" className="input-with-icon" placeholder="Unique Identifiers (Marks, Engravings)" />
                    </div>

                    <div className="file-upload-box" style={{ marginTop: '1rem', flexDirection: 'column', textAlign: 'center', gap: '1rem' }}>
                        <FiUploadCloud size={32} color="#6b7280" />
                        <div>
                            <p style={{ fontWeight: 600 }}>Upload Receipt / Invoice / Photo</p>
                            <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Supports JPG, PNG, GIF, PDF</p>
                        </div>
                        <input
                            type="file"
                            onChange={(e) => setImage(e.target.files[0])}
                            style={{ margin: '0 auto' }}
                        />
                    </div>

                    <button
                        className="btn btn-primary"
                        style={{ width: '100%', marginTop: '1rem', padding: '1rem', fontSize: '1.1rem' }}
                        onClick={handleSubmit}
                    >
                        Submit Report
                    </button>

                </div>

            </div>
        </div >
    );
};

export default ReportLost;
