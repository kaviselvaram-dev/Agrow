"use client";

import React from 'react';
import PricePulseChart from '@/components/farmer/PricePulseChart';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { marketService } from '@/services/marketService';

export default function BuyerMarketPage() {
    const [prices, setPrices] = React.useState([]);
    const [chartData, setChartData] = React.useState([]);

    React.useEffect(() => {
        // Fetch Market Prices
        const fetchData = async () => {
            const { data: marketData } = await marketService.getMarketPrices();
            if (marketData) setPrices(marketData);

            // Fetch Chart Data (Mocking crop name for now, ideal to select one)
            const { data: historyData } = await marketService.getPriceHistory('Wheat');
            if (historyData) {
                setChartData(historyData.map(d => ({
                    day: new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' }),
                    price: d.price
                })));
            }
        };

        fetchData();

        // Subscribe to Realtime Updates
        const subscription = marketService.subscribeToPrices((newPrice) => {
            setPrices(prev => prev.map(p => p.id === newPrice.id ? newPrice : p));
        });

        return () => subscription.unsubscribe();
    }, []);

    return (
        <div style={{ paddingBottom: '40px' }}>
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>Market Trends</h1>
                <p style={{ color: 'var(--color-text-secondary)' }}>Track commodity prices across regions.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px' }}>
                <PricePulseChart data={chartData.length > 0 ? chartData : undefined} />

                <div className="glass" style={{ padding: '24px', borderRadius: '24px', border: '1px solid var(--color-border)' }}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '20px', fontWeight: '700' }}>National Spot Prices</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                        {(prices.length > 0 ? prices : [
                            { crop_name: 'Wheat (Sharbati)', trend: '+12%', price: 2450, location: 'MP' },
                            { crop_name: 'Basmati Rice', trend: '-1%', price: 4100, location: 'Punjab' },
                        ]).map((item, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', background: 'rgba(255,255,255,0.03)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div>
                                    <div style={{ fontWeight: '600', marginBottom: '4px', fontSize: '1.1rem' }}>{item.crop_name}</div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>{item.location}</div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontWeight: '700', fontFamily: 'monospace', fontSize: '1.2rem', color: 'var(--color-primary-light)' }}>₹{item.price}</div>
                                    <div style={{
                                        fontSize: '0.8rem',
                                        color: (typeof item.trend === 'string' && item.trend.startsWith('+')) || (typeof item.trend === 'number' && item.trend > 0) ? 'var(--color-success)' : 'var(--color-error)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px'
                                    }}>
                                        {/* Display trend with +/- if needed */}
                                        {typeof item.trend === 'number' && item.trend > 0 ? `+${item.trend}` : item.trend}
                                        {
                                            ((typeof item.trend === 'string' && item.trend.startsWith('+')) || (typeof item.trend === 'number' && item.trend > 0))
                                                ? <ArrowUpRight size={14} />
                                                : <ArrowDownRight size={14} />
                                        }
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
