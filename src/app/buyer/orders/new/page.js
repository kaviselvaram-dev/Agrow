"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Button from '@/components/Button';
import { ChevronLeft, ShieldCheck, Lock, CheckCircle, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export default function OrderPage() {
    const [step, setStep] = useState('review'); // review, processing, complete

    const handlePay = () => {
        setStep('processing');
        setTimeout(() => {
            setStep('complete');
        }, 2000);
    };

    return (
        <main style={{ minHeight: '100vh', background: 'var(--color-background)' }}>
            <Navbar />

            <div style={{ maxWidth: '600px', margin: '0 auto', paddingTop: '120px', paddingBottom: '48px', paddingLeft: '24px', paddingRight: '24px' }}>
                <a href="/buyer/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)', marginBottom: '32px', textDecoration: 'none' }}>
                    <ChevronLeft size={20} /> Cancel Order
                </a>

                <div style={{
                    background: 'var(--color-surface)',
                    borderRadius: 'var(--border-radius-lg)',
                    border: '1px solid var(--border-color)',
                    overflow: 'hidden',
                    padding: '32px'
                }}>

                    {step === 'review' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <h1 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '24px' }}>Confirm Order</h1>

                            <div style={{ marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid var(--border-color)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Item</span>
                                    <span style={{ fontWeight: '600' }}>Wheat - Sharbati Premium</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Quantity</span>
                                    <span>50 Quintals</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Seller</span>
                                    <span>Ramesh Kumar</span>
                                </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px', fontSize: '1.25rem', fontWeight: '700' }}>
                                <span>Total Amount</span>
                                <span>₹1,22,500</span>
                            </div>

                            <div style={{
                                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                                border: '1px solid #6366f1',
                                borderRadius: '8px',
                                padding: '16px',
                                marginBottom: '24px',
                                display: 'flex',
                                gap: '12px'
                            }}>
                                <ShieldCheck size={24} color="#6366f1" />
                                <div>
                                    <h4 style={{ fontWeight: '600', marginBottom: '4px', color: '#8b5cf6' }}>Secure Escrow Payment</h4>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                                        Your funds will be locked in a Smart Contract and only released after delivery is confirmed.
                                    </p>
                                </div>
                            </div>

                            <Button variant="primary" fullWidth onClick={handlePay}>
                                Pay ₹1,22,500 into Escrow
                            </Button>
                        </motion.div>
                    )}

                    {step === 'processing' && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{ textAlign: 'center', padding: '48px 0' }}
                        >
                            <div style={{ marginBottom: '24px' }}>
                                <Lock size={48} color="var(--color-accent)" style={{ animation: 'pulse 2s infinite' }} />
                            </div>
                            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Initiating Smart Contract...</h2>
                            <p style={{ color: 'var(--color-text-secondary)' }}>Please wait while verify transaction on blockchain.</p>
                        </motion.div>
                    )}

                    {step === 'complete' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                                <div style={{
                                    width: '64px',
                                    height: '64px',
                                    backgroundColor: 'rgba(46, 160, 67, 0.1)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 16px'
                                }}>
                                    <CheckCircle size={32} color="var(--color-success)" />
                                </div>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '8px' }}>Payment Locked in Escrow</h2>
                                <p style={{ color: 'var(--color-text-secondary)' }}>Order #8842 has been placed successfully.</p>
                            </div>

                            <div style={{
                                backgroundColor: 'var(--color-background)',
                                padding: '16px',
                                borderRadius: '8px',
                                border: '1px solid var(--border-color)',
                                marginBottom: '24px'
                            }}>
                                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Transaction Hash</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-accent)', fontFamily: 'monospace' }}>
                                    0x7f9a...3b21
                                    <ExternalLink size={14} />
                                </div>
                            </div>

                            <Button variant="outline" fullWidth onClick={() => window.location.href = '/buyer/dashboard'}>
                                Return to Dashboard
                            </Button>
                        </motion.div>
                    )}

                </div>
            </div>
        </main>
    );
}
