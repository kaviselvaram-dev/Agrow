"use client";

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Truck, MapPin } from 'lucide-react';

// Dynamic imports for Leaflet
const MapContainer = dynamic(
    () => import('react-leaflet').then((mod) => mod.MapContainer),
    { ssr: false }
);
const TileLayer = dynamic(
    () => import('react-leaflet').then((mod) => mod.TileLayer),
    { ssr: false }
);
const Marker = dynamic(
    () => import('react-leaflet').then((mod) => mod.Marker),
    { ssr: false }
);
const Popup = dynamic(
    () => import('react-leaflet').then((mod) => mod.Popup),
    { ssr: false }
);
const Polyline = dynamic(
    () => import('react-leaflet').then((mod) => mod.Polyline),
    { ssr: false }
);

export default function LogisticsMap({ vehicles }) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // Fix Leaflet Default Icon issue in Next.js
        (async function initLeaflet() {
            // Import Leaflet CSS
            await import('leaflet/dist/leaflet.css');

            // Fix Icons
            const L = await import('leaflet');
            delete L.Icon.Default.prototype._getIconUrl;

            L.Icon.Default.mergeOptions({
                iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
                iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
                shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
            });

            setMounted(true);
        })();
    }, []);

    if (!mounted) return <div style={{ height: '600px', background: '#111827', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>Loading Logistics Network...</div>;

    // Use passed vehicles or fallback
    const mapVehicles = vehicles || [];

    return (
        <div style={{ height: '600px', width: '100%', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--color-border)', position: 'relative' }}>
            <MapContainer
                center={[20.5937, 78.9629]} // Center of India
                zoom={5}
                style={{ height: '100%', width: '100%', background: '#ffffff' }}
                // Restrict view to South Asia region roughly
                maxBounds={[[6.0, 68.0], [38.0, 98.0]]}
                minZoom={4}
            >
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                />

                {mapVehicles.map((vehicle) => (
                    <React.Fragment key={vehicle.id}>
                        {/* Vehicle Marker */}
                        <Marker position={vehicle.coordinates}>
                            <Popup>
                                <div style={{ minWidth: '200px' }}>
                                    <strong>{vehicle.id}</strong><br />
                                    {vehicle.type}<br />
                                    Status: <span style={{ color: vehicle.status === 'On Route' ? 'green' : 'orange' }}>{vehicle.status}</span><br />
                                    Driver: {vehicle.driver}<br />
                                    Cargo: {vehicle.cargo}
                                </div>
                            </Popup>
                        </Marker>

                        {/* Route Line if On Route and Destination Exists */}
                        {vehicle.status === 'On Route' && vehicle.destination && (
                            <Polyline
                                positions={[vehicle.coordinates, vehicle.destination]}
                                color="#3b82f6"
                                weight={3}
                                dashArray="10, 10"
                                opacity={0.6}
                            />
                        )}
                        {/* Destination Marker (Optional, smaller or different icon could be better but reusing Marker for simplicity) */}
                        {vehicle.status === 'On Route' && vehicle.destination && (
                            <Marker position={vehicle.destination} opacity={0.5}>
                                <Popup>Destination: {vehicle.location.split('->')[1]?.trim()}</Popup>
                            </Marker>
                        )}
                    </React.Fragment>
                ))}
            </MapContainer>

            <div style={{
                position: 'absolute',
                bottom: '24px',
                right: '24px',
                zIndex: 1000,
                background: 'rgba(255, 255, 255, 0.9)',
                padding: '12px 16px',
                borderRadius: '8px',
                border: '1px solid var(--color-border)',
                color: '#000',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '0.9rem' }}>Legend</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <div style={{ width: '12px', height: '12px', background: '#2563eb', borderRadius: '50%', border: '2px solid white', boxShadow: '0 0 0 1px #2563eb' }}></div>
                    <span style={{ fontSize: '0.8rem' }}>Vehicle</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '20px', height: '2px', background: '#3b82f6', borderTop: '2px dashed #3b82f6' }}></div>
                    <span style={{ fontSize: '0.8rem' }}>Active Route</span>
                </div>
            </div>
        </div>
    );
}
