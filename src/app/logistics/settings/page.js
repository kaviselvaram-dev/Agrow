"use client";

import React, { useState } from 'react';
import { Settings, Save, Bell, Truck, Building, Mail, CheckCircle, AlertCircle } from 'lucide-react';
import Button from '@/components/Button';

export default function SettingsPage() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        companyName: 'GreenMove Logistics',
        regNumber: 'L-8842-KAT',
        email: 'ops@greenmove.com',
        speedUnit: 'km/h',
        fuelType: 'Diesel',
        emailAlerts: true,
        smsAlerts: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSave = () => {
        setLoading(true);
        setSuccess(false);

        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);

            // Reset success message after 3 seconds
            setTimeout(() => setSuccess(false), 3000);
        }, 1500);
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'rgba(107, 114, 128, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-text-primary)'
                }}>
                    <Settings size={24} />
                </div>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Settings</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Manage your logistics profile and preferences.</p>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                {/* Company Profile */}
                <div className="glass" style={{ padding: '32px', borderRadius: '24px' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Building size={20} color="var(--color-primary)" /> Company Profile
                    </h2>
                    <div style={{ display: 'grid', gap: '20px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Company Name</label>
                            <input
                                type="text"
                                name="companyName"
                                value={formData.companyName}
                                onChange={handleChange}
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)' }}
                            />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Registration Number</label>
                                <input
                                    type="text"
                                    name="regNumber"
                                    value={formData.regNumber}
                                    onChange={handleChange}
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Contact Email</label>
                                <div style={{ position: 'relative' }}>
                                    <Mail size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--color-text-secondary)' }} />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)' }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Fleet Preferences */}
                <div className="glass" style={{ padding: '32px', borderRadius: '24px' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Truck size={20} color="var(--color-accent)" /> Fleet Preferences
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Default Speed Unit</label>
                            <select
                                name="speedUnit"
                                value={formData.speedUnit}
                                onChange={handleChange}
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)' }}
                            >
                                <option value="km/h">Kilometers per hour (km/h)</option>
                                <option value="mph">Miles per hour (mph)</option>
                            </select>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Primary Fuel Type</label>
                            <select
                                name="fuelType"
                                value={formData.fuelType}
                                onChange={handleChange}
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)' }}
                            >
                                <option value="Diesel">Diesel</option>
                                <option value="Electric">Electric (EV)</option>
                                <option value="Hybrid">Hybrid</option>
                                <option value="CNG">CNG</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Notifications */}
                <div className="glass" style={{ padding: '32px', borderRadius: '24px' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Bell size={20} color="#f59e0b" /> Notifications
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                name="emailAlerts"
                                checked={formData.emailAlerts}
                                onChange={handleChange}
                                style={{ width: '20px', height: '20px', accentColor: 'var(--color-primary)' }}
                            />
                            <span>Email Alerts for Delivery Updates</span>
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                name="smsAlerts"
                                checked={formData.smsAlerts}
                                onChange={handleChange}
                                style={{ width: '20px', height: '20px', accentColor: 'var(--color-primary)' }}
                            />
                            <span>SMS Alerts for Emergency Stops</span>
                        </label>
                    </div>
                </div>

                {/* Save Button */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '8px' }}>
                    <Button
                        variant="primary"
                        size="lg"
                        icon={Save}
                        onClick={handleSave}
                        disabled={loading}
                    >
                        {loading ? 'Saving...' : 'Save Changes'}
                    </Button>

                    {success && (
                        <div style={{ color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '500' }}>
                            <CheckCircle size={20} /> Settings saved successfully!
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}
