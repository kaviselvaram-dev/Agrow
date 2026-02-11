"use client";

import React from 'react';
import { Map, Leaf, TrendingUp, Clock, ChevronRight, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/Button';

export default function RoutesPage() {
    // Mock Data
    const optimizationStats = {
        fuelSaved: '1,240 L',
        timeSaved: '48 Hours',
        carbonOffset: '3.2 Tons',
        efficiency: '+18%'
    };

    const activeRoutes = [
        { id: 'RT-001', from: 'Chennai', to: 'Bangalore', distance: '345 km', original: '380 km', saved: '35 km', score: 98, status: 'Optimized', vehicle: 'TN-01-AB-1234' },
        { id: 'RT-002', from: 'Madurai', to: 'Coimbatore', distance: '210 km', original: '235 km', saved: '25 km', score: 95, status: 'Optimized', vehicle: 'TN-02-CD-5678' },
        { id: 'RT-003', from: 'Salem', to: 'Trichy', distance: '140 km', original: '140 km', saved: '0 km', score: 88, status: 'Standard', vehicle: 'KA-05-EF-9012' },
    ];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <Link href="/logistics/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)', marginBottom: '16px', textDecoration: 'none' }}>
                        <ArrowLeft size={20} /> Back to Dashboard
                    </Link>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>Route Optimization</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>AI-driven routing to minimize costs and carbon footprint.</p>
                </div>
                <Button variant="primary" icon={Leaf}>Run AI Optimizer</Button>
            </div>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '40px' }}>
                <div className="glass" style={{ padding: '24px', borderRadius: '16px', background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(6, 95, 70, 0.05))', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
                        <div>
                            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>Fuel Saved (Monthly)</p>
                            <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-success)' }}>{optimizationStats.fuelSaved}</h3>
                        </div>
                        <div style={{ padding: '8px', background: 'var(--color-success)', color: 'white', borderRadius: '8px' }}>
                            <Leaf size={20} />
                        </div>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <TrendingUp size={14} /> 12% vs last month
                    </p>
                </div>

                <div className="glass" style={{ padding: '24px', borderRadius: '16px' }}>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>Time Saved</p>
                    <h3 style={{ fontSize: '2rem', fontWeight: 'bold' }}>{optimizationStats.timeSaved}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '8px' }}>Across 12 vehicles</p>
                </div>

                <div className="glass" style={{ padding: '24px', borderRadius: '16px' }}>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>Carbon Offset</p>
                    <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>{optimizationStats.carbonOffset}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '8px' }}>Equivalent to 150 trees</p>
                </div>
            </div>

            {/* Routes List */}
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '24px' }}>Active Routes</h3>
            <div style={{ display: 'grid', gap: '16px' }}>
                {activeRoutes.map((route) => (
                    <div key={route.id} className="glass" style={{ padding: '24px', borderRadius: '16px', position: 'relative', overflow: 'hidden' }}>
                        {route.status === 'Optimized' && (
                            <div style={{ position: 'absolute', top: '16px', right: '16px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--color-success)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' }}>
                                AI Optimized
                            </div>
                        )}

                        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '20px' }}>
                            <div style={{ width: '40px', height: '40px', background: 'rgba(0,0,0,0.05)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Map size={20} color="var(--color-text-secondary)" />
                            </div>
                            <div>
                                <h4 style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{route.from} <ChevronRight size={16} style={{ margin: '0 4px', verticalAlign: 'middle' }} /> {route.to}</h4>
                                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Vehicle: {route.vehicle}</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.5)', padding: '16px', borderRadius: '12px', justifyContent: 'space-around' }}>
                            <div style={{ textAlign: 'center' }}>
                                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Distance</p>
                                <p style={{ fontWeight: 'bold' }}>{route.distance}</p>
                            </div>
                            <div style={{ width: '1px', background: 'rgba(0,0,0,0.1)' }} />
                            <div style={{ textAlign: 'center' }}>
                                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Saved</p>
                                <p style={{ fontWeight: 'bold', color: 'var(--color-success)' }}>{route.saved}</p>
                            </div>
                            <div style={{ width: '1px', background: 'rgba(0,0,0,0.1)' }} />
                            <div style={{ textAlign: 'center' }}>
                                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Efficiency</p>
                                <p style={{ fontWeight: 'bold', color: route.score > 90 ? 'var(--color-success)' : '#f59e0b' }}>{route.score}/100</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
