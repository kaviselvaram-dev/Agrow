"use client";

import React, { useState, useEffect } from 'react';
import Button from '@/components/Button';
import { useUser } from '@/context/UserContext';
import { User, Bell, Shield, Wallet, Languages, Save } from 'lucide-react';

export default function FarmerSettingsPage() {
    const { user, updateUser } = useUser();
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        email: '',
        phone: ''
    });
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name,
                location: user.location,
                email: user.email || '',
                phone: user.phone || ''
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        updateUser(formData);
        setIsEditing(false);
        alert('Profile updated successfully!');
    };

    return (
        <div style={{ maxWidth: '800px' }}>
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>Settings</h1>
                <p style={{ color: 'var(--color-text-secondary)' }}>Manage your profile and preferences.</p>
            </div>

            <div className="glass" style={{ padding: '32px', borderRadius: '24px', border: '1px solid var(--color-border)' }}>

                {/* Profile Section */}
                <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', marginBottom: '40px', paddingBottom: '32px', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, #1a4d2e, #15803d)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold', color: '#fff', boxShadow: '0 10px 20px -5px rgba(21, 128, 61, 0.4)' }}>
                        {user?.avatar || 'R'}
                    </div>

                    <div style={{ flex: 1 }}>
                        {isEditing ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '400px' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '4px', color: 'var(--color-text-secondary)' }}>Full Name</label>
                                    <input
                                        type="text" name="name" value={formData.name} onChange={handleChange}
                                        style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '1rem', background: '#fff' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '4px', color: 'var(--color-text-secondary)' }}>Location</label>
                                    <input
                                        type="text" name="location" value={formData.location} onChange={handleChange}
                                        style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '1rem', background: '#fff' }}
                                    />
                                </div>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <Button variant="primary" onClick={handleSave}>
                                        <Save size={16} /> Save
                                    </Button>
                                    <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '4px' }}>{user?.name}</h2>
                                <p style={{ color: 'var(--color-text-secondary)' }}>Farmer • {user?.location}</p>
                                <div style={{ marginTop: '16px' }}>
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        style={{ fontSize: '0.9rem', color: 'var(--color-primary)', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, fontWeight: '600' }}
                                    >
                                        Edit Profile
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Settings List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <SettingItem icon={Bell} title="Notifications" desc="Push alerts for prices and orders" toggle />
                    <SettingItem icon={Shield} title="Security & Privacy" desc="2FA and data privacy settings" />
                    <SettingItem icon={Wallet} title="Payment Methods" desc="Bank accounts and UPI" />
                    <SettingItem icon={Languages} title="Language (भाषा)" desc="English (selected)" />
                </div>
            </div>
        </div>
    );
}

const SettingItem = ({ icon: Icon, title, desc, toggle }) => (
    <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '16px',
        borderRadius: '12px',
        transition: 'background 0.2s',
        cursor: 'pointer',
        /* hover effect handled by CSS usually, simulating simplicity here */
        border: '1px solid transparent'
    }}>
        <div style={{ width: '40px', height: '40px', background: '#f3f4f6', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '16px', color: 'var(--color-text-secondary)' }}>
            <Icon size={20} />
        </div>
        <div style={{ flex: 1 }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '2px' }}>{title}</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>{desc}</p>
        </div>
        {toggle && (
            <div style={{ width: '40px', height: '24px', background: 'var(--color-primary)', borderRadius: '12px', position: 'relative' }}>
                <div style={{ width: '20px', height: '20px', background: '#fff', borderRadius: '50%', position: 'absolute', top: '2px', right: '2px' }} />
            </div>
        )}
    </div>
);
