"use client";

import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import AuthForm from '@/components/AuthForm';
import Link from 'next/link';
import { useUser } from '@/context/UserContext';
import { Sprout } from 'lucide-react';

export default function AuthPage() {
    const router = useRouter();
    const params = useParams();
    const { simulateLogin } = useUser();

    // Capitalize role for display
    const roleParam = params?.role || 'user';
    const roleDisplay = roleParam.charAt(0).toUpperCase() + roleParam.slice(1);

    const validRoles = ['farmer', 'buyer', 'logistics'];

    if (!validRoles.includes(roleParam.toLowerCase())) {
        return (
            <div style={{ padding: '100px', textAlign: 'center' }}>
                <h1>Invalid Role</h1>
                <Link href="/onboarding" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>
                    Return to Role Selection
                </Link>
            </div>
        );
    }

    // Helper to get users DB
    const getUsersDB = () => {
        try {
            return JSON.parse(localStorage.getItem('agrow-users-db') || '[]');
        } catch (e) {
            return [];
        }
    };

    const handleLogin = async (formData) => {
        const users = getUsersDB();
        const user = users.find(u => u.email === formData.email);

        if (!user) {
            throw new Error('Account not found. Please sign up.');
        }

        if (user.password !== formData.password) {
            throw new Error('Invalid password.');
        }

        if (user.role !== roleDisplay) {
            throw new Error(`This email is registered as ${user.role}. Please log in via the ${user.role} portal.`);
        }

        simulateLogin(user);
        router.push(`/${roleParam}/dashboard`);
    };

    const handleSignup = async (formData) => {
        const users = getUsersDB();

        // Check if email already exists
        const existingUser = users.find(u => u.email === formData.email);
        if (existingUser) {
            throw new Error(`Email already registered as ${existingUser.role}. Please use a different email.`);
        }

        // Create new user
        const newUser = {
            id: `simulated-${roleParam}-${Date.now()}`,
            name: formData.name || (roleParam === 'farmer' ? 'Ramesh Kumar' : roleParam === 'buyer' ? 'Fresh Foods Ltd.' : 'Swift Logistics'),
            email: formData.email,
            password: formData.password, // Store password for simulation
            role: roleDisplay,
            location: roleParam === 'farmer' ? 'Punjab, India' : roleParam === 'buyer' ? 'Mumbai, MH' : 'Delhi, NCR',
            avatar: roleDisplay[0]
        };

        // Save to DB
        users.push(newUser);
        localStorage.setItem('agrow-users-db', JSON.stringify(users));

        simulateLogin(newUser);
        router.push(`/${roleParam}/dashboard`);
    };

    return (
        <main style={{
            minHeight: '100vh',
            background: 'var(--color-background)',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <nav style={{ padding: '20px 40px', display: 'flex', alignItems: 'center' }}>
                <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '700', fontSize: '1.25rem' }}>
                    <Sprout color="var(--color-primary)" />
                    Agrow.
                </Link>
            </nav>

            <div style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px',
                background: 'linear-gradient(to bottom, var(--color-background), var(--color-surface-hover))'
            }}>
                <div style={{ width: '100%', maxWidth: '400px' }}>
                    <AuthForm
                        role={roleDisplay}
                        onLogin={handleLogin}
                        onSignup={handleSignup}
                    />
                    <div style={{ textAlign: 'center', marginTop: '24px' }}>
                        <Link href="/onboarding" style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', textDecoration: 'underline' }}>
                            Choose a different role
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
