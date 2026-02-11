"use client";

import React from 'react';
import StatsCard from '@/components/StatsCard';
import PriceIntelligence from '@/components/PriceIntelligence';
import PricePulseChart from '@/components/farmer/PricePulseChart';
import AggregationHub from '@/components/farmer/AggregationHub';
import Button from '@/components/Button';
import { DollarSign, Package, ShoppingCart, Plus } from 'lucide-react';

export default function FarmerDashboard() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

            {/* Action Bar */}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <a href="/farmer/crops/new" style={{ textDecoration: 'none' }}>
                    <Button variant="primary">
                        <Plus size={18} /> List New Crop
                    </Button>
                </a>
            </div>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
                <StatsCard
                    title="Total Earnings"
                    value="₹1,24,500"
                    icon={DollarSign}
                    trend="up"
                    trendValue="12%"
                />
                <StatsCard
                    title="Active Listings"
                    value="3"
                    icon={Package}
                    trend="up"
                    trendValue="1"
                />
                <StatsCard
                    title="Pending Orders"
                    value="5"
                    icon={ShoppingCart}
                    trend="down"
                    trendValue="2"
                />
            </div>

            {/* Main Content Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px' }}>
                {/* Left Column: Charts & Tables */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', minWidth: 0 }}>
                    <div style={{ minHeight: '300px' }}>
                        <PricePulseChart />
                    </div>

                    <div style={{
                        backgroundColor: 'var(--color-surface)',
                        borderRadius: 'var(--border-radius-lg)',
                        padding: '24px',
                        border: '1px solid var(--color-border)'
                    }}>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', fontWeight: '600' }}>Recent Orders</h3>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--color-border)', textAlign: 'left' }}>
                                    <th style={{ padding: '12px', color: 'var(--color-text-secondary)', fontWeight: '500', fontSize: '0.9rem' }}>Crop</th>
                                    <th style={{ padding: '12px', color: 'var(--color-text-secondary)', fontWeight: '500', fontSize: '0.9rem' }}>Qty</th>
                                    <th style={{ padding: '12px', color: 'var(--color-text-secondary)', fontWeight: '500', fontSize: '0.9rem' }}>Status</th>
                                    <th style={{ padding: '12px', color: 'var(--color-text-secondary)', fontWeight: '500', fontSize: '0.9rem' }}>Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    { crop: 'Wheat', qty: '50 Q', status: 'Locked', amount: '₹1.2L' },
                                    { crop: 'Rice', qty: '20 Q', status: 'Delivered', amount: '₹85k' },
                                    { crop: 'Potato', qty: '100 Q', status: 'In Transit', amount: '₹60k' },
                                ].map((order, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <td style={{ padding: '16px 12px' }}>{order.crop}</td>
                                        <td style={{ padding: '16px 12px' }}>{order.qty}</td>
                                        <td style={{ padding: '16px 12px' }}>
                                            <span style={{
                                                padding: '4px 8px',
                                                borderRadius: '4px',
                                                fontSize: '0.75rem',
                                                backgroundColor: order.status === 'Locked' ? 'rgba(245, 158, 11, 0.1)' :
                                                    order.status === 'Delivered' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                                                color: order.status === 'Locked' ? 'var(--color-warning)' :
                                                    order.status === 'Delivered' ? 'var(--color-success)' : 'var(--color-info)'
                                            }}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '16px 12px', fontWeight: '600' }}>{order.amount}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Right Column: AI Insights & Aggregation */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <AggregationHub />
                    <PriceIntelligence />
                </div>
            </div>
        </div>
    );
}
