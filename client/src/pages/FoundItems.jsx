import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiFilter, FiPlus, FiX } from 'react-icons/fi';
import FoundItemCard from '../components/FoundItemCard';
import itemTypeList from '../data/itemTypeList';

const FoundItems = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const [showFilter, setShowFilter] = useState(false);
    const [items, setItems] = useState([]);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                let url = 'http://localhost:5000/api/found-items';
                const queryParams = [];
                if (searchTerm) queryParams.push(`title=${searchTerm}`);
                if (selectedType) queryParams.push(`type=${selectedType}`);

                if (queryParams.length > 0) {
                    url += `?${queryParams.join('&')}`;
                }

                const res = await fetch(url);
                const data = await res.json();
                setItems(data);
            } catch (error) {
                console.error("Error fetching found items:", error);
            }
        };

        fetchItems();
    }, [searchTerm, selectedType]);

    const filteredItems = items;

    return (
        <div className="report-lost-page" style={{ alignItems: 'normal' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h1 className="page-title" style={{ marginBottom: 0, fontSize: '2rem' }}>Recently Found Items</h1>
                    <Link to="/report-found">
                        <button className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FiPlus /> Report Found Item
                        </button>
                    </Link>
                </div>

                {/* Search and Filter Bar */}
                <div style={{ background: 'white', padding: '1rem', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div style={{ flex: 1, position: 'relative' }}>
                            <FiSearch style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                            <input
                                type="text"
                                placeholder="Search found items..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.5rem', border: '1px solid #e5e7eb', borderRadius: '8px', outline: 'none' }}
                            />
                        </div>
                        <button
                            className="btn"
                            onClick={() => setShowFilter(!showFilter)}
                            style={{
                                border: '1px solid #e5e7eb',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                color: showFilter ? '#2563eb' : '#374151',
                                backgroundColor: showFilter ? '#eff6ff' : 'white'
                            }}
                        >
                            <FiFilter /> Filter
                        </button>
                    </div>

                    {/* Filter Dropdown Area */}
                    {showFilter && (
                        <div style={{ paddingTop: '1rem', borderTop: '1px solid #f3f4f6', animation: 'fadeIn 0.2s ease-in-out' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                                <span style={{ fontWeight: 600, color: '#374151' }}>Filter by Type:</span>
                                <select
                                    value={selectedType}
                                    onChange={(e) => setSelectedType(e.target.value)}
                                    style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none', minWidth: '200px' }}
                                >
                                    <option value="">All Types</option>
                                    {itemTypeList.map((type, index) => (
                                        <option key={index} value={type}>{type}</option>
                                    ))}
                                </select>

                                {selectedType && (
                                    <button
                                        onClick={() => setSelectedType('')}
                                        style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: '#ef4444', background: 'none', border: 'none', fontSize: '0.9rem', cursor: 'pointer' }}
                                    >
                                        <FiX /> Clear Filter
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Grid */}
                <div className="items-grid">
                    {filteredItems.length > 0 ? (
                        filteredItems.map(item => (
                            <FoundItemCard key={item._id} item={item} />
                        ))
                    ) : (
                        <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
                            <h3>No items found matching your criteria.</h3>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default FoundItems;
