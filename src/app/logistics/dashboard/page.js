"use client";

import React from 'react';


import WarehouseCubes from '@/components/logistics/WarehouseCubes';
import AgriFacts from '@/components/AgriFacts';
import StatsCard from '@/components/StatsCard';
import { Truck, Map, Box, Activity } from 'lucide-react';

export default function LogisticsDashboard() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
                <StatsCard title="Active Fleet" value="12" icon={Truck} trend="up" trendValue="2" />
                <StatsCard title="Total Distance" value="8,400km" icon={Map} trend="up" trendValue="1200km" />
                <StatsCard title="Storage Util" value="68%" icon={Box} trend="down" trendValue="5%" />
                <StatsCard title="Revenue" value="₹4.2L" icon={Activity} trend="up" trendValue="15%" />
            </div>

            {/* Content */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
                <div className="glass" style={{ padding: '32px', borderRadius: '24px', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '16px', fontWeight: '700' }}>Sustainable Logistics Network</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text-secondary)' }}>
                        Our optimized routing algorithms reduce carbon emissions by up to 30% per delivery.
                    </p>
                    <div style={{ marginTop: '40px' }}>
                        <WarehouseCubes />
                    </div>
                </div>
                <AgriFacts />
            </div>
        </div>
    );
}
