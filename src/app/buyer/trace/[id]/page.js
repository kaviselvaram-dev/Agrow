"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import { ShieldCheck, Calendar, MapPin, Truck, CheckCircle, Box, ExternalLink, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '@/components/Button';
import Link from 'next/link';

export default function TraceabilityPage({ params: paramsPromise }) {
    const params = React.use(paramsPromise);
    const id = params.id;
    const steps = [
        { title: 'Harvested', date: 'Feb 02, 2026', location: 'Punjab, India', icon: Calendar, status: 'completed', hash: '0x3a...2f91' },
        { title: 'Quality Check', date: 'Feb 03, 2026', location: 'Lab A - Verified', icon: ShieldCheck, status: 'completed', hash: '0x8b...4e21' },
        { title: 'Aggregation', date: 'Feb 04, 2026', location: 'Central Hub', icon: Box, status: 'completed', hash: '0x1c...9d32' },
        { title: 'In Transit', date: 'Feb 05, 2026', location: 'Route NH-44', icon: Truck, status: 'active', hash: '0x7e...1a09' },
        { title: 'Delivered', date: '-', location: '-', icon: CheckCircle, status: 'pending', hash: '-' },
    ];

    return (
        <main style={{ minHeight: '100vh', background: 'var(--color-background)', paddingBottom: '80px' }}>
            <Navbar />

            <div style={{ maxWidth: '1000px', margin: '0 auto', paddingTop: '120px', paddingLeft: '24px', paddingRight: '24px' }}>
                <Link href="/buyer/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)', marginBottom: '32px', textDecoration: 'none' }}>
                    <ArrowLeft size={20} /> Back to Marketplace
                </Link>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '48px' }}>

                    {/* Left: Digital Passport */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{ marginBottom: '40px' }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                                <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>Wheat - Sharbati Gold</h1>
                                <span style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--color-success)', padding: '6px 12px', borderRadius: '20px', fontSize: '0.9rem', fontWeight: '600', border: '1px solid rgba(16, 185, 129, 0.2)' }}>Verified Batch #{id || '8842'}</span>
                            </div>
                            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.2rem', lineHeight: '1.6' }}>
                                Premium grade wheat harvested from organic certified farms in Punjab. Fully traceable supply chain secured by AgriChain protocol.
                            </p>
                        </motion.div>

                        <div style={{ position: 'relative', paddingLeft: '32px' }}>
                            {/* Timeline Line */}
                            <div style={{ position: 'absolute', top: '20px', left: '15px', bottom: '0', width: '2px', background: 'var(--color-border)' }} />

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
                                {steps.map((step, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        style={{ position: 'relative' }}
                                    >
                                        {/* Dot */}
                                        <div style={{
                                            position: 'absolute',
                                            left: '-39px',
                                            top: '0',
                                            width: '16px',
                                            height: '16px',
                                            borderRadius: '50%',
                                            background: step.status === 'completed' ? 'var(--color-success)' : step.status === 'active' ? 'var(--color-accent)' : 'var(--color-surface-hover)',
                                            border: '4px solid var(--color-background)',
                                            boxShadow: step.status === 'active' ? '0 0 0 4px rgba(245, 158, 11, 0.2)' : 'none'
                                        }} />

                                        <div style={{
                                            background: 'var(--color-surface)',
                                            border: '1px solid var(--color-border)',
                                            borderRadius: '16px',
                                            padding: '24px',
                                            display: 'flex',
                                            gap: '20px',
                                            opacity: step.status === 'pending' ? 0.5 : 1
                                        }}>
                                            <div style={{
                                                width: '48px',
                                                height: '48px',
                                                borderRadius: '12px',
                                                background: 'rgba(255, 255, 255, 0.05)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: step.status === 'active' ? 'var(--color-accent)' : 'var(--color-text-primary)'
                                            }}>
                                                <step.icon size={24} />
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                                    <h3 style={{ fontSize: '1.2rem', fontWeight: '700' }}>{step.title}</h3>
                                                    <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>{step.date}</span>
                                                </div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '16px' }}>
                                                    <MapPin size={14} /> {step.location}
                                                </div>

                                                {step.hash !== '-' && (
                                                    <div style={{
                                                        background: 'rgba(0, 0, 0, 0.3)',
                                                        padding: '8px 12px',
                                                        borderRadius: '8px',
                                                        fontFamily: 'monospace',
                                                        fontSize: '0.8rem',
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        alignItems: 'center',
                                                        color: 'var(--color-text-muted)'
                                                    }}>
                                                        <span>Tx: {step.hash}</span>
                                                        <ExternalLink size={12} style={{ cursor: 'pointer', color: 'var(--color-primary)' }} />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Certificate */}
                    <div style={{ position: 'sticky', top: '120px', height: 'fit-content' }}>
                        <div style={{
                            background: 'linear-gradient(135deg, #111827 0%, #064e3b 100%)',
                            borderRadius: '24px',
                            padding: '32px',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            boxShadow: '0 20px 40px -10px rgba(0,0,0,0.5)',
                            textAlign: 'center'
                        }}>
                            <div style={{ width: '80px', height: '80px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <ShieldCheck size={40} color="var(--color-success)" />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '8px' }}>Blockchain Verified</h3>
                            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginBottom: '24px' }}>
                                This product's journey is immutable and recorded on the AgriChain ledger.
                            </p>

                            <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', marginBottom: '24px' }}>
                                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}>Carbon Footprint</div>
                                <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#fff' }}>0.4 kg CO2e/kg</div>
                            </div>

                            <Link href="/buyer/orders/new">
                                <Button variant="primary" fullWidth style={{ borderRadius: '12px' }}>Buy Now</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
