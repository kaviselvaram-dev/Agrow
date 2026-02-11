"use client";

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';

// Dynamically import Leaflet components to avoid SSR issues
const MapContainer = dynamic(
    () => import('react-leaflet').then((mod) => mod.MapContainer),
    { ssr: false }
);
const TileLayer = dynamic(
    () => import('react-leaflet').then((mod) => mod.TileLayer),
    { ssr: false }
);
const CircleMarker = dynamic(
    () => import('react-leaflet').then((mod) => mod.CircleMarker),
    { ssr: false }
);
const Popup = dynamic(
    () => import('react-leaflet').then((mod) => mod.Popup),
    { ssr: false }
);

const TradePulseMap = () => {
    const [pulseData, setPulseData] = useState([]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Simulate live trade data
        const initialData = [
            { id: 1, lat: 20.5937, lng: 78.9629, volume: 500, type: 'Wheat', value: '₹12L' }, // India Center
            { id: 2, lat: 31.1471, lng: 75.3412, volume: 800, type: 'Rice', value: '₹24L' }, // Punjab
            { id: 3, lat: 19.0760, lng: 72.8777, volume: 300, type: 'Cotton', value: '₹15L' }, // Maharashtra
            { id: 4, lat: 13.0827, lng: 80.2707, volume: 450, type: 'Spices', value: '₹8L' }, // Chennai
        ];
        setPulseData(initialData);

        // Simulate updating pulses
        const interval = setInterval(() => {
            setPulseData(prev => prev.map(p => ({
                ...p,
                volume: p.volume + (Math.random() > 0.5 ? 20 : -20)
            })));
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    if (!mounted) return <div style={{ height: '500px', background: '#030712' }}>Loading Global Trade Map...</div>;

    return (
        <section style={{ height: '600px', position: 'relative', borderTop: '1px solid var(--color-border)' }}>
            <div style={{
                position: 'absolute',
                top: '24px',
                left: '24px',
                zIndex: 1000,
                background: 'rgba(3, 7, 18, 0.8)',
                padding: '16px',
                borderRadius: '12px',
                border: '1px solid var(--color-border)',
                backdropFilter: 'blur(8px)'
            }}>
                <h3 style={{ color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '8px', height: '8px', background: 'var(--color-primary)', borderRadius: '50%', boxShadow: '0 0 10px var(--color-primary)' }} />
                    Live Trade Pulse
                </h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Real-time aggregated transaction data</p>
            </div>

            <MapContainer
                center={[22.5937, 78.9629]}
                zoom={5}
                style={{ height: '100%', width: '100%', background: '#030712' }}
                scrollWheelZoom={false}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                {pulseData.map((pulse) => (
                    <CircleMarker
                        key={pulse.id}
                        center={[pulse.lat, pulse.lng]}
                        pathOptions={{ color: '#10b981', fillColor: '#10b981', fillOpacity: 0.4 }}
                        radius={pulse.volume / 40}
                    >
                        <Popup>
                            <div style={{ color: '#030712' }}>
                                <strong style={{ fontSize: '1.1rem' }}>{pulse.type}</strong><br />
                                Volume: {pulse.volume} Quintals<br />
                                Value: {pulse.value}
                            </div>
                        </Popup>
                    </CircleMarker>
                ))}
            </MapContainer>
        </section>
    );
};

export default TradePulseMap;
