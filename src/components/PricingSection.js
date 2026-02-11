"use client";

import React from 'react';
import { Check } from 'lucide-react';
import Button from './Button';

const PricingSection = () => {
    return (
        <section id="pricing" style={{ padding: '100px 24px', background: 'var(--color-surface)' }}>
            <div className="container-width">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>
                        Plans for Everyone
                    </h3>
                    <h2 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--color-text-primary)' }}>
                        Fair Pricing. No Hidden Fees.
                    </h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', maxWidth: '1000px', margin: '0 auto' }}>
                    {/* Free Plan */}
                    <div style={{
                        padding: '40px',
                        borderRadius: '24px',
                        border: '1px solid var(--color-border)',
                        background: '#fff'
                    }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '8px' }}>Farmer Basic</h3>
                        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '24px' }}>Essential tools for smallholders.</p>
                        <div style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '32px', color: 'var(--color-text-primary)' }}>
                            Free
                        </div>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                            <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><Check size={20} color="var(--color-success)" /> Direct Market Access</li>
                            <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><Check size={20} color="var(--color-success)" /> Basic Weather Alerts</li>
                            <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><Check size={20} color="var(--color-success)" /> Community Support</li>
                        </ul>
                        <Button variant="outline" style={{ width: '100%' }}>Get Started</Button>
                    </div>

                    {/* Pro Plan */}
                    <div style={{
                        padding: '40px',
                        borderRadius: '24px',
                        border: '2px solid var(--color-primary)',
                        background: '#f0fdf4',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{ position: 'absolute', top: '24px', right: '-30px', background: 'var(--color-primary)', color: '#fff', padding: '4px 40px', transform: 'rotate(45deg)', fontSize: '0.8rem', fontWeight: '600' }}>POPULAR</div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '8px' }}>Agrow Pro</h3>
                        <p style={{ color: 'var(--color-primary-dark)', marginBottom: '24px' }}>Advanced insights & logistics.</p>
                        <div style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '32px', color: 'var(--color-text-primary)' }}>
                            ₹499<span style={{ fontSize: '1rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>/mo</span>
                        </div>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                            <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><Check size={20} color="var(--color-success)" /> AI Price Predictions</li>
                            <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><Check size={20} color="var(--color-success)" /> Smart Contract Escrow</li>
                            <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><Check size={20} color="var(--color-success)" /> Logistics Support</li>
                            <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}><Check size={20} color="var(--color-success)" /> Verified Badge</li>
                        </ul>
                        <Button variant="primary" style={{ width: '100%' }}>Start Free Trial</Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PricingSection;
