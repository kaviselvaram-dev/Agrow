"use client";

import React, { useState } from 'react';
import CropCard from '@/components/CropCard';
import { Search, Filter, SlidersHorizontal, Check } from 'lucide-react';

export default function BuyerDashboard() {
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', 'Cereals', 'Vegetables', 'Fruits', 'Spices'];
    const filters = [
        { name: 'Organic Certified', count: 12 },
        { name: 'Within 100km', count: 8 },
        { name: 'Smart Contract Verified', count: 24 },
        { name: 'Bulk Available (>10t)', count: 5 },
    ];

    const crops = [
        { crop: "Wheat - Sharbati Premium", farmer: "Ramesh Kumar", location: "Punjab", price: "2,450", quantity: "50", sustainable: true },
        { crop: "Basmati Rice - Grade A", farmer: "Sukhdev Singh", location: "Haryana", price: "4,200", quantity: "20", sustainable: true },
        { crop: "Potatoes - Kufri Jyoti", farmer: "Amit Patel", location: "Gujarat", price: "1,200", quantity: "100", sustainable: false },
        { crop: "Organic Turmeric", farmer: "Lakshmi Devi", location: "Andhra Pradesh", price: "8,500", quantity: "5", sustainable: true },
        { crop: "Soybean - Gold", farmer: "Rajesh Gupta", location: "Madhya Pradesh", price: "3,800", quantity: "30", sustainable: false },
        { crop: "Green Cardamom", farmer: "Joseph Thomas", location: "Kerala", price: "45,000", quantity: "0.5", sustainable: true },
    ];

    return (
        <div style={{ display: 'flex', gap: '32px', minHeight: '100vh' }}>

            {/* Sidebar Filters */}
            <aside style={{ width: '280px', display: 'flex', flexDirection: 'column', gap: '32px', position: 'sticky', top: '24px', height: 'fit-content' }}>
                <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <SlidersHorizontal size={20} /> Filters
                    </h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {filters.map((filter, i) => (
                            <label key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', padding: '8px', borderRadius: '8px', transition: 'background 0.2s', ':hover': { background: 'rgba(255,255,255,0.05)' } }}>
                                <div style={{ width: '18px', height: '18px', border: '2px solid var(--color-border)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {i === 2 && <div style={{ width: '10px', height: '10px', background: 'var(--color-primary)', borderRadius: '2px' }} />}
                                </div>
                                <span style={{ fontSize: '0.95rem', color: 'var(--color-text-secondary)', flex: 1 }}>{filter.name}</span>
                                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{filter.count}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '16px', color: 'var(--color-text-secondary)' }}>Categories</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                style={{
                                    padding: '6px 12px',
                                    borderRadius: '20px',
                                    fontSize: '0.9rem',
                                    background: activeCategory === cat ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)',
                                    color: activeCategory === cat ? '#fff' : 'var(--color-text-secondary)',
                                    border: '1px solid transparent',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div style={{ flex: 1 }}>
                {/* Search Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Marketplace</h1>

                    <div style={{ position: 'relative', width: '300px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search crops, farmers..."
                            style={{
                                width: '100%',
                                padding: '12px 16px 12px 48px',
                                background: 'var(--color-surface)',
                                border: '1px solid var(--color-border)',
                                borderRadius: '24px',
                                color: 'var(--color-text-primary)',
                                outline: 'none',
                                fontSize: '0.95rem'
                            }}
                        />
                    </div>
                </div>

                {/* Results Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '32px'
                }}>
                    {crops.map((crop, index) => (
                        <CropCard key={index} {...crop} />
                    ))}
                </div>
            </div>
        </div>
    );
}
