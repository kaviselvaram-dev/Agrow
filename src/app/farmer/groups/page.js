"use client";

import React from 'react';
import Link from 'next/link';
import Button from '@/components/Button';
import { Users, ChevronLeft, TrendingUp, Info } from 'lucide-react';

export default function MyGroupsPage() {
    // Mock Data for the group
    const groupData = {
        name: "Punjab Wheat Aggregators",
        crop: "Wheat (Sharbati)",
        goal: 10,
        current: 7.2,
        premium: "15%",
        members: [
            { id: 1, name: "You", location: "Amritsar", quantity: "2.0T", status: "Verified", time: "Just now" },
            { id: 2, name: "Suresh Kumar", location: "Jalandhar", quantity: "3.5T", status: "Verified", time: "2h ago" },
            { id: 3, name: "Anita Devi", location: "Ludhiana", quantity: "1.7T", status: "Pending", time: "5h ago" },
        ]
    };

    const progress = (groupData.current / groupData.goal) * 100;

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            {/* Header */}
            <Link href="/farmer/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)', marginBottom: '24px', fontSize: '0.9rem' }}>
                <ChevronLeft size={16} /> Back to Dashboard
            </Link>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {groupData.name} <span style={{ fontSize: '0.9rem', padding: '4px 12px', background: 'var(--color-success-bg)', color: 'var(--color-success)', borderRadius: '20px', fontWeight: '600' }}>Active</span>
                    </h1>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem' }}>Pooling {groupData.crop} to unlock bulk pricing.</p>
                </div>
                <Button variant="primary" icon={Users}>Invite Neighbor</Button>
            </div>

            {/* Progress Card */}
            <div className="glass" style={{ padding: '40px', borderRadius: '24px', marginBottom: '32px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))' }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                    <div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Current Pool</p>
                        <p style={{ fontSize: '2.5rem', fontWeight: '800' }}>{groupData.current}T <span style={{ fontSize: '1.2rem', color: 'var(--color-text-secondary)', fontWeight: '500' }}>/ {groupData.goal}T</span></p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Potential Bonus</p>
                        <p style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--color-success)' }}>+{groupData.premium}</p>
                    </div>
                </div>

                {/* Progress Bar */}
                <div style={{ height: '24px', background: 'rgba(0,0,0,0.05)', borderRadius: '12px', overflow: 'hidden', position: 'relative', marginBottom: '16px' }}>
                    <div style={{
                        width: `${progress}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))',
                        borderRadius: '12px',
                        transition: 'width 1s ease-out'
                    }} />
                </div>
                <p style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', color: 'var(--color-text-secondary)' }}>
                    <TrendingUp size={16} /> Only {(groupData.goal - groupData.current).toFixed(1)}T more needed to hit the target price of ₹2,450/q.
                </p>
            </div>

            {/* Members List */}
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '24px' }}>Group Members ({groupData.members.length})</h3>
            <div style={{ display: 'grid', gap: '16px' }}>
                {groupData.members.map((member) => (
                    <div key={member.id} className="glass" style={{ padding: '24px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '24px' }}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, #e0f2fe, #dbeafe)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                            {member.name[0]}
                        </div>
                        <div style={{ flex: 1 }}>
                            <h4 style={{ fontWeight: '600', marginBottom: '4px' }}>{member.name}</h4>
                            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>{member.location} • {member.time}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{member.quantity}</p>
                            <span style={{
                                fontSize: '0.8rem',
                                padding: '2px 8px',
                                borderRadius: '12px',
                                background: member.status === 'Verified' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                                color: member.status === 'Verified' ? 'var(--color-success)' : '#d97706'
                            }}>
                                {member.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '40px', padding: '24px', background: 'rgba(59, 130, 246, 0.05)', borderRadius: '16px', display: 'flex', gap: '16px' }}>
                <Info size={24} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                <div>
                    <h4 style={{ fontWeight: '600', marginBottom: '4px', color: 'var(--color-primary)' }}>How Bulk Pricing Works</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>
                        When your group reaches the 10T target, a smart contract automatically executes all sell orders at the pre-negotiated bulk rate.
                        Payments are distributed instantly to individual wallets.
                    </p>
                </div>
            </div>
        </div>
    );
}
