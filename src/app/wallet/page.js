"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import AgriVault from '@/components/wallet/AgriVault';
import { Wallet, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { ConnectButton } from '@rainbow-me/rainbowkit';

import { useUser } from '@/context/UserContext';

export default function WalletPage() {
    const { user } = useUser();

    const getDashboardLink = () => {
        if (!user) return '/';
        const role = user.role?.toLowerCase();
        if (role === 'logistics') return '/logistics/dashboard';
        if (role === 'buyer') return '/buyer/dashboard';
        return '/farmer/dashboard';
    };

    return (
        <main style={{ minHeight: '100vh', background: 'var(--color-background)', paddingBottom: '80px' }}>
            <Navbar />

            <div style={{ maxWidth: '1000px', margin: '0 auto', paddingTop: '120px', paddingLeft: '24px', paddingRight: '24px' }}>
                <Link href={getDashboardLink()} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)', marginBottom: '32px', textDecoration: 'none' }}>
                    <ArrowLeft size={20} /> Back to Dashboard
                </Link>



                <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Wallet size={40} color="var(--color-accent)" />
                            AgriVault
                        </h1>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.2rem' }}>
                            Your decentralized finance hub. Secure escrow payments & automated settlements.
                        </p>
                    </div>
                    <ConnectButton />
                </div>

                <AgriVault />
            </div>
        </main>
    );
}
