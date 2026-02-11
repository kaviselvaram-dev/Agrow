"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import RoleCard from '@/components/RoleCard';
import { Tractor, ShoppingBag, Truck } from 'lucide-react';
import { motion } from 'framer-motion';
import { useUser } from '@/context/UserContext';
import { useRouter } from 'next/navigation';

export default function Onboarding() {
    const { simulateLogin } = useUser();
    const router = useRouter();

    const handleRoleSelect = (role, href) => {
        // Redirect to Auth Page
        router.push(`/onboarding/${role.toLowerCase()}`);
    };

    const roles = [
        {
            title: "Farmer",
            description: "Maximize yield & profit. Access AI pricing and global buyers.",
            icon: Tractor,
            href: "/farmer/dashboard"
        },
        {
            title: "Buyer",
            description: "Secure & traceable sourcing. Verified quality, directly from farms.",
            icon: ShoppingBag,
            href: "/buyer/dashboard"
        },
        {
            title: "Logistics",
            description: "Optimize route & revenue. Manage fleets and storage hubs.",
            icon: Truck,
            href: "/logistics/dashboard"
        }
    ];

    return (
        <main style={{ minHeight: '100vh', background: 'var(--color-background)', position: 'relative' }}>
            <Navbar />

            <div style={{
                paddingTop: '120px',
                paddingBottom: '80px',
                maxWidth: '1400px',
                margin: '0 auto',
                paddingLeft: '4vw',
                paddingRight: '4vw',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100vh'
            }}>
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: '64px' }}
                >
                    <h1 style={{
                        fontSize: '3.5rem',
                        fontWeight: '800',
                        marginBottom: '16px',
                        letterSpacing: '-0.02em',
                        color: 'var(--color-text-primary)'
                    }}>
                        Choose Your Path
                    </h1>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
                        Select your role to enter the decentralized backbone of global agriculture.
                    </p>
                </motion.div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                    gap: '32px',
                    width: '100%'
                }}>
                    {roles.map((role, index) => (
                        <RoleCard
                            key={index}
                            {...role}
                            index={index}
                            onClick={() => handleRoleSelect(role.title, role.href)}
                        />
                    ))}
                </div>
            </div>
        </main>
    );
}
