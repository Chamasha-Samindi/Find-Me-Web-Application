import React, { useState } from 'react';
import { FiX, FiUploadCloud } from 'react-icons/fi';

const EditItemModal = ({ item, onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        title: item.title,
        location: item.location,
        date: item.itemCategory === 'lost' ? item.lost_date : (item.date || item.found_date),
        description: item.description,
        contact_phone: item.contact_phone || '',
        contact_email: item.contact_email || '',
        type: item.item_type || item.type // Handle field name differences
    });
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(item.image ? `http://localhost:5000/${item.image.replace(/\\/g, "/")}` : null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const token = JSON.parse(localStorage.getItem('user')).token;
            const type = item.itemCategory; // 'lost' or 'found' passed from Profile
            const url = `http://localhost:5000/api/${type === 'lost' ? 'lost-items' : 'found-items'}/${item.id}`;

            const data = new FormData();
            data.append('title', formData.title);
            data.append('location', formData.location);
            data.append('date', formData.date); // Backend expects 'date' in body for update
            data.append('description', formData.description);
            data.append('type', formData.type);

            const contact = JSON.stringify({
                phone: formData.contact_phone,
                email: formData.contact_email
            });
            data.append('contact', contact);

            if (image) {
                data.append('image', image);
            }

            const res = await fetch(url, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: data
            });

            if (res.ok) {
                onSuccess();
            } else {
                const errorData = await res.json();
                alert(errorData.message || 'Failed to update item');
            }
        } catch (error) {
            console.error("Error updating item:", error);
            alert("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', zIndex: 1000
        }}>
            <div style={{
                backgroundColor: 'white', borderRadius: '12px', width: '90%', maxWidth: '600px',
                maxHeight: '90vh', overflowY: 'auto', padding: '2rem', position: 'relative'
            }}>
                <button
                    onClick={onClose}
                    style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}
                >
                    <FiX />
                </button>

                <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Edit Item</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>What was {item.itemCategory === 'lost' ? 'Lost' : 'Found'}?</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="form-input"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Category</label>
                        <select
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                            className="form-input"
                        >
                            <option value="Electronic">Electronic</option>
                            <option value="Clothing">Clothing</option>
                            <option value="Documents">Documents</option>
                            <option value="Wallet/Bag">Wallet/Bag</option>
                            <option value="Jewelry">Jewelry</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Location</label>
                        <input
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            className="form-input"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Date</label>
                        <input
                            type="date"
                            name="date"
                            value={formData.date ? formData.date.split('T')[0] : ''}
                            onChange={handleChange}
                            className="form-input"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            className="form-input"
                            rows="4"
                            required
                        ></textarea>
                    </div>

                    <div className="form-group">
                        <label>Image</label>
                        <div
                            style={{
                                border: '2px dashed #d1d5db', borderRadius: '8px', padding: '1rem',
                                textAlign: 'center', cursor: 'pointer', position: 'relative'
                            }}
                            onClick={() => document.getElementById('edit-image-upload').click()}
                        >
                            {preview ? (
                                <img src={preview} alt="Preview" style={{ maxHeight: '200px', maxWidth: '100%', objectFit: 'contain' }} />
                            ) : (
                                <div style={{ color: '#6b7280' }}>
                                    <FiUploadCloud size={24} />
                                    <p>Click to upload new image</p>
                                </div>
                            )}
                            <input
                                id="edit-image-upload"
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                style={{ display: 'none' }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label>Contact Phone</label>
                            <input
                                type="tel"
                                name="contact_phone"
                                value={formData.contact_phone}
                                onChange={handleChange}
                                className="form-input"
                            />
                        </div>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label>Contact Email</label>
                            <input
                                type="email"
                                name="contact_email"
                                value={formData.contact_email}
                                onChange={handleChange}
                                className="form-input"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%' }}
                        disabled={loading}
                    >
                        {loading ? 'Updating...' : 'Save Changes'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EditItemModal;
