"use client";

import React, { useState } from 'react';
import { Truck, MapPin, Phone, AlertCircle, CheckCircle, Clock, ArrowLeft, List } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/Button';
import LogisticsMap from '@/components/logistics/LogisticsMap';

export default function FleetPage() {
    const [showMap, setShowMap] = useState(false);

    // Mock Data
    const fleetStatus = {
        total: 12,
        active: 8,
        maintenance: 2,
        idle: 2
    };

    const vehicles = [
        {
            id: 'TN-01-AB-1234',
            driver: 'Rajesh Kumar',
            phone: '+91 98765 43210',
            location: 'Chennai -> Madurai',
            status: 'On Route',
            eta: '4h 30m',
            cargo: 'Rice (20T)',
            type: 'Heavy Truck',
            coordinates: [13.0827, 80.2707], // Chennai
            destination: [9.9252, 78.1198]   // Madurai
        },
        {
            id: 'TN-02-CD-5678',
            driver: 'Senthil Balaji',
            phone: '+91 98765 43211',
            location: 'Coimbatore',
            status: 'Idle',
            eta: '-',
            cargo: 'Empty',
            type: 'Medium Truck',
            coordinates: [11.0168, 76.9558], // Coimbatore
            destination: null
        },
        {
            id: 'KA-05-EF-9012',
            driver: 'Amit Singh',
            phone: '+91 98765 43212',
            location: 'Bangalore -> Mysore',
            status: 'On Route',
            eta: '1h 15m',
            cargo: 'Wheat (15T)',
            type: 'Heavy Truck',
            coordinates: [12.9716, 77.5946], // Bangalore
            destination: [12.2958, 76.6394]  // Mysore
        },
        {
            id: 'TN-01-GH-3456',
            driver: 'Muthu Vel',
            phone: '+91 98765 43213',
            location: 'Chennai Hub',
            status: 'Maintenance',
            eta: '2 Days',
            cargo: '-',
            type: 'Light Van',
            coordinates: [13.0827, 80.2707], // Chennai
            destination: null
        },
        {
            id: 'KL-07-IJ-7890',
            driver: 'Jose Thomas',
            phone: '+91 98765 43214',
            location: 'Cochin -> Trivandrum',
            status: 'On Route',
            eta: '3h 45m',
            cargo: 'Spices (5T)',
            type: 'Medium Truck',
            coordinates: [9.9312, 76.2673], // Cochin
            destination: [8.5241, 76.9366]  // Trivandrum
        },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'On Route': return 'var(--color-success)';
            case 'Maintenance': return '#ef4444'; // Red
            case 'Idle': return '#f59e0b'; // Amber
            default: return 'var(--color-text-secondary)';
        }
    };

    const getStatusBg = (status) => {
        switch (status) {
            case 'On Route': return 'rgba(16, 185, 129, 0.1)';
            case 'Maintenance': return 'rgba(239, 68, 68, 0.1)';
            case 'Idle': return 'rgba(245, 158, 11, 0.1)';
            default: return 'rgba(0,0,0,0.05)';
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <Link href="/logistics/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)', marginBottom: '16px', textDecoration: 'none' }}>
                        <ArrowLeft size={20} /> Back to Dashboard
                    </Link>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>Active Fleet</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Real-time tracking and management of your logistics fleet.</p>
                </div>
                <Button
                    variant="primary"
                    icon={showMap ? List : MapPin}
                    onClick={() => setShowMap(!showMap)}
                >
                    {showMap ? 'View List' : 'View Live Map'}
                </Button>
            </div>

            {/* Status Cards */}
            {!showMap && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '32px' }}>
                    <div className="glass" style={{ padding: '24px', borderRadius: '16px' }}>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '8px' }}>Total Vehicles</p>
                        <h3 style={{ fontSize: '2rem', fontWeight: 'bold' }}>{fleetStatus.total}</h3>
                    </div>
                    <div className="glass" style={{ padding: '24px', borderRadius: '16px' }}>
                        <p style={{ color: 'var(--color-success)', fontSize: '0.9rem', marginBottom: '8px' }}>On Route</p>
                        <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-success)' }}>{fleetStatus.active}</h3>
                    </div>
                    <div className="glass" style={{ padding: '24px', borderRadius: '16px' }}>
                        <p style={{ color: '#ef4444', fontSize: '0.9rem', marginBottom: '8px' }}>Maintenance</p>
                        <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ef4444' }}>{fleetStatus.maintenance}</h3>
                    </div>
                    <div className="glass" style={{ padding: '24px', borderRadius: '16px' }}>
                        <p style={{ color: '#f59e0b', fontSize: '0.9rem', marginBottom: '8px' }}>Idle</p>
                        <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f59e0b' }}>{fleetStatus.idle}</h3>
                    </div>
                </div>
            )}

            {/* Content: Map or List */}
            {showMap ? (
                <div className="glass" style={{ padding: '24px', borderRadius: '16px' }}>
                    <LogisticsMap vehicles={vehicles} />
                </div>
            ) : (
                <>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '24px' }}>Vehicle List</h3>
                    <div style={{ display: 'grid', gap: '16px' }}>
                        {vehicles.map((vehicle) => (
                            <div key={vehicle.id} className="glass" style={{ padding: '24px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>

                                {/* Icon */}
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '12px',
                                    background: 'rgba(59, 130, 246, 0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--color-primary)'
                                }}>
                                    <Truck size={24} />
                                </div>

                                {/* Info */}
                                <div style={{ flex: 2, minWidth: '200px' }}>
                                    <h4 style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '4px' }}>{vehicle.id}</h4>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>{vehicle.type} • {vehicle.driver}</p>
                                </div>

                                {/* Location/Route */}
                                <div style={{ flex: 2, minWidth: '200px' }}>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <MapPin size={14} /> Current Location
                                    </p>
                                    <p style={{ fontWeight: '600' }}>{vehicle.location}</p>
                                </div>

                                {/* Cargo */}
                                <div style={{ flex: 1, minWidth: '150px' }}>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Cargo</p>
                                    <p style={{ fontWeight: '500' }}>{vehicle.cargo}</p>
                                </div>

                                {/* Status */}
                                <div style={{ padding: '8px 16px', borderRadius: '20px', background: getStatusBg(vehicle.status), color: getStatusColor(vehicle.status), fontWeight: '600', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    {vehicle.status === 'On Route' && <Clock size={16} />}
                                    {vehicle.status === 'Maintenance' && <AlertCircle size={16} />}
                                    {vehicle.status === 'Idle' && <CheckCircle size={16} />}
                                    {vehicle.status}
                                    {vehicle.eta !== '-' && <span style={{ opacity: 0.8, fontSize: '0.85rem', marginLeft: '4px' }}>({vehicle.eta})</span>}
                                </div>

                                {/* Action */}
                                <Button variant="outline" size="sm" icon={Phone} style={{ border: 'none' }}></Button>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
