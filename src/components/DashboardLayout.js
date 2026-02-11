"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser } from '@/context/UserContext';
import { Sprout, LayoutDashboard, Package, TrendingUp, Settings, LogOut, Wallet, Truck, Map, Warehouse } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import styles from './DashboardLayout.module.css';

const DashboardLayout = ({ children, role = 'Farmer' }) => {
    const pathname = usePathname();

    const { user } = useUser();

    // Role-based Navigation
    const roleNavItems = {
        Farmer: [
            { label: 'Overview', icon: LayoutDashboard, href: '/farmer/dashboard' },
            { label: 'My Crops', icon: Package, href: '/farmer/crops' },
            { label: 'Market Prices', icon: TrendingUp, href: '/farmer/market' }, // Ensure this exists or fallback
            { label: 'AgriVault', icon: Wallet, href: '/wallet' },
            { label: 'Settings', icon: Settings, href: '/farmer/settings' },
        ],
        Buyer: [
            { label: 'Overview', icon: LayoutDashboard, href: '/buyer/dashboard' },
            { label: 'Marketplace', icon: Sprout, href: '/buyer/market' },
            { label: 'My Orders', icon: Package, href: '/buyer/orders' },
            { label: 'Traceability', icon: TrendingUp, href: '/buyer/trace/1' }, // Demo link
            { label: 'AgriVault', icon: Wallet, href: '/wallet' },
            { label: 'Settings', icon: Settings, href: '/buyer/settings' },
        ],
        Logistics: [
            { label: 'Overview', icon: LayoutDashboard, href: '/logistics/dashboard' },
            { label: 'Active Fleet', icon: Truck, href: '/logistics/fleet' },
            { label: 'Route Optimization', icon: Map, href: '/logistics/routes' },
            { label: 'Cold Storage', icon: Warehouse, href: '/logistics/storage' },
            { label: 'AgriVault', icon: Wallet, href: '/wallet' },
            { label: 'Settings', icon: Settings, href: '/logistics/settings' },
        ]
    };

    const navItems = roleNavItems[role] || roleNavItems['Farmer'];

    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <Link href="/" className={styles.logo}>
                    <Sprout size={28} color="var(--color-primary)" />
                    <span style={{ color: 'var(--color-text-primary)' }}>Agrow</span>
                </Link>

                <nav className={styles.nav}>
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`${styles.navItem} ${pathname === item.href ? styles.active : ''}`}
                        >
                            <item.icon size={20} />
                            <span>{item.label}</span>
                        </Link>
                    ))}

                    <Link href="/" className={styles.navItem} style={{ marginTop: 'auto' }}>
                        <LogOut size={20} />
                        <span>Logout</span>
                    </Link>
                </nav>
            </aside>

            <main className={styles.main}>
                <header className={styles.header}>
                    <h1 className={styles.title}>{role} Dashboard</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <ConnectButton showBalance={false} chainStatus="icon" accountStatus="avatar" />
                        <div className={styles.userProfile}>
                            <div className={styles.avatar}>
                                {user?.avatar || role[0]}
                            </div>
                            <span>Welcome, {user?.name || 'User'}</span>
                        </div>
                    </div>
                </header>
                {children}
            </main>
        </div>
    );
};

export default DashboardLayout;
