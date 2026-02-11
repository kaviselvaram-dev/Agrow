"use client";

import React from 'react';
import PricePulseChart from '@/components/farmer/PricePulseChart';
import PriceIntelligence from '@/components/PriceIntelligence';
import { TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function FarmerMarketPage() {
    return (
        <div style={{ paddingBottom: '40px' }}>
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>Market Intelligence</h1>
                <p style={{ color: 'var(--color-text-secondary)' }}>Real-time prices and AI-driven forecasts.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    {/* Main Chart */}
                    <PricePulseChart />

                    {/* Market News / Trends */}
                    <div className="glass" style={{ padding: '24px', borderRadius: '24px', border: '1px solid var(--color-border)' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '20px', fontWeight: '700' }}>Regional Trends</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {[
                                { crop: 'Wheat (Sharbati)', trend: '+12%', price: '₹2,450', region: 'Madhya Pradesh' },
                                { crop: 'Mustard Seeds', trend: '+5%', price: '₹5,600', region: 'Rajasthan' },
                                { crop: 'Cotton (Long Staple)', trend: '-2%', price: '₹6,100', region: 'Gujarat' },
                            ].map((item, i) => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                                    <div>
                                        <div style={{ fontWeight: '600', marginBottom: '4px' }}>{item.crop}</div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>{item.region}</div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontWeight: '700', fontFamily: 'monospace', fontSize: '1.1rem' }}>{item.price}</div>
                                        <div style={{
                                            fontSize: '0.8rem',
                                            color: item.trend.startsWith('+') ? 'var(--color-success)' : 'var(--color-error)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px'
                                        }}>
                                            {item.trend} {item.trend.startsWith('+') ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div>
                    <PriceIntelligence />
                </div>
            </div>
        </div>
    );
}
