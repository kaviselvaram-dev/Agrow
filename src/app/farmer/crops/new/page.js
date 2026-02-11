"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import { ChevronLeft, Upload } from 'lucide-react';
import { useCrops } from '@/context/CropContext';
import Link from 'next/link';

export default function AddCropPage() {
    const router = useRouter();
    const { addCrop } = useCrops();
    const [loading, setLoading] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        variety: '',
        quantity: '',
        price: '',
        harvestDate: '',
        description: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API delay for realism
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Add to context
        addCrop({
            ...formData,
            quantity: formData.quantity + ' kg', // Format for display
            date: new Date().toISOString().split('T')[0],
            image: '' // Placeholder handled by card
        });

        router.push('/farmer/crops');
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <Link href="/farmer/crops" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)', marginBottom: '24px', fontSize: '0.9rem' }}>
                <ChevronLeft size={16} /> Back to Crops
            </Link>

            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '8px' }}>List New Harvest</h1>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem' }}>Enter details to generate a smart contract.</p>
            </div>

            <form onSubmit={handleSubmit} className="glass" style={{ padding: '40px', borderRadius: '24px', border: '1px solid var(--color-border)', background: '#fff' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                    <div>
                        <label className="label">Crop Name</label>
                        <select
                            name="name"
                            className="input"
                            required
                            value={formData.name}
                            onChange={handleChange}
                        >
                            <option value="">Select Crop</option>
                            <option value="Wheat">Wheat</option>
                            <option value="Rice">Rice</option>
                            <option value="Corn">Corn</option>
                            <option value="Cotton">Cotton</option>
                            <option value="Sugarcane">Sugarcane</option>
                        </select>
                    </div>
                    <div>
                        <label className="label">Variety</label>
                        <input
                            type="text"
                            name="variety"
                            className="input"
                            placeholder="e.g. Sharbati, Basmati"
                            required
                            value={formData.variety}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                    <div>
                        <label className="label">Quantity (kg)</label>
                        <input
                            type="number"
                            name="quantity"
                            className="input"
                            placeholder="e.g. 1000"
                            required
                            value={formData.quantity}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label className="label">Expected Price (₹/kg)</label>
                        <input
                            type="number"
                            name="price"
                            className="input"
                            placeholder="e.g. 25"
                            required
                            value={formData.price}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div style={{ marginBottom: '32px' }}>
                    <label className="label">Description & Quality Notes</label>
                    <textarea
                        name="description"
                        className="input"
                        rows="4"
                        placeholder="Describe soil quality, fertilizers used, etc."
                        style={{ resize: 'vertical' }}
                        value={formData.description}
                        onChange={handleChange}
                    ></textarea>
                </div>

                {/* File Upload Simulation */}
                <div
                    onClick={() => document.getElementById('fileInput').click()}
                    style={{ border: '2px dashed var(--color-border)', borderRadius: '12px', padding: '40px', textAlign: 'center', marginBottom: '32px', cursor: 'pointer', background: '#f9fafb' }}
                >
                    <input
                        type="file"
                        id="fileInput"
                        style={{ display: 'none' }}
                        onChange={(e) => {
                            if (e.target.files?.[0]) {
                                alert(`File selected: ${e.target.files[0].name}`);
                            }
                        }}
                    />
                    <div style={{ width: '48px', height: '48px', background: '#e5e7eb', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: 'var(--color-text-secondary)' }}>
                        <Upload size={24} />
                    </div>
                    <p style={{ fontWeight: '600', marginBottom: '4px' }}>Upload Quality Certificates</p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>PDF or JPG up to 10MB</p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
                    <Button variant="outline" type="button" onClick={() => router.back()}>Cancel</Button>
                    <Button variant="primary" type="submit" disabled={loading}>
                        {loading ? 'Creating Contract...' : 'List Crop'}
                    </Button>
                </div>
            </form>

            <style jsx>{`
                .label {
                    display: block;
                    font-size: 0.9rem;
                    font-weight: 600;
                    margin-bottom: 8px;
                    color: var(--color-text-secondary);
                }
                .input {
                    width: 100%;
                    padding: 12px 16px;
                    border-radius: 12px;
                    border: 1px solid var(--color-border);
                    font-size: 1rem;
                    background: #fff;
                    transition: border-color 0.2s;
                    font-family: inherit;
                }
                .input:focus {
                    outline: none;
                    border-color: var(--color-primary);
                    box-shadow: 0 0 0 3px var(--color-primary-glow);
                }
            `}</style>
        </div>
    );
}
