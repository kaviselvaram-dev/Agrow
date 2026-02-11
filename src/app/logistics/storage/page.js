"use client";

import React from 'react';
import { Warehouse, Thermometer, Droplets, AlertTriangle, Plus, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/Button';

export default function StoragePage() {
    // Mock Data
    const storageUnits = [
        { id: 'CS-01', location: 'Chennai Hub', type: 'Cold Storage', capacity: 1000, current: 850, temp: '4°C', humidity: '65%', status: 'Optimal' },
        { id: 'CS-02', location: 'Madurai Depot', type: 'Cold Storage', capacity: 800, current: 300, temp: '5°C', humidity: '60%', status: 'Optimal' },
        { id: 'DS-01', location: 'Bangalore Hub', type: 'Dry Storage', capacity: 2000, current: 1800, temp: '24°C', humidity: '45%', status: 'Near Full' },
        { id: 'CS-03', location: 'Coimbatore', type: 'Cold Storage', capacity: 500, current: 100, temp: '8°C', humidity: '70%', status: 'Warning' },
    ];

    const getStatusColor = (status, temp) => {
        if (status === 'Warning') return '#ef4444';
        if (status === 'Near Full') return '#f59e0b';
        return 'var(--color-success)';
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <Link href="/logistics/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)', marginBottom: '16px', textDecoration: 'none' }}>
                        <ArrowLeft size={20} /> Back to Dashboard
                    </Link>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>Cold Storage Management</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Monitor environmental conditions and capacity utilization.</p>
                </div>
                <Button variant="primary" icon={Plus}>Add New Unit</Button>
            </div>

            {/* Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
                {storageUnits.map((unit) => {
                    const utilization = (unit.current / unit.capacity) * 100;
                    const statusColor = getStatusColor(unit.status);

                    return (
                        <div key={unit.id} className="glass" style={{ padding: '24px', borderRadius: '24px', position: 'relative' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                    <div style={{ width: '48px', height: '48px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                                        <Warehouse size={24} />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{unit.location}</h3>
                                        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>ID: {unit.id}</p>
                                    </div>
                                </div>
                                <div style={{ padding: '4px 12px', borderRadius: '20px', background: statusColor === '#ef4444' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)', color: statusColor, fontSize: '0.8rem', fontWeight: '600' }}>
                                    {unit.status}
                                </div>
                            </div>

                            {/* Capacity Bar */}
                            <div style={{ marginBottom: '24px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '8px' }}>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Utilization</span>
                                    <span style={{ fontWeight: 'bold' }}>{utilization.toFixed(0)}%</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: 'rgba(0,0,0,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ width: `${utilization}%`, height: '100%', background: utilization > 80 ? '#f59e0b' : 'var(--color-primary)', borderRadius: '4px' }} />
                                </div>
                                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginTop: '4px', textAlign: 'right' }}>
                                    {unit.current} / {unit.capacity} Tons
                                </p>
                            </div>

                            {/* Sensors */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                <div style={{ padding: '16px', background: 'rgba(255,255,255,0.5)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <Thermometer size={20} color="#ef4444" />
                                    <div>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Temp</p>
                                        <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{unit.temp}</p>
                                    </div>
                                </div>
                                <div style={{ padding: '16px', background: 'rgba(255,255,255,0.5)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <Droplets size={20} color="#3b82f6" />
                                    <div>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Humidity</p>
                                        <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{unit.humidity}</p>
                                    </div>
                                </div>
                            </div>

                            {unit.status === 'Warning' && (
                                <div style={{ marginTop: '20px', padding: '12px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444', fontSize: '0.9rem' }}>
                                    <AlertTriangle size={16} />
                                    <span>Temperature above threshold! Check cooling system.</span>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
