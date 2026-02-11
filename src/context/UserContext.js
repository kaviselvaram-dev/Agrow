"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { authService } from '@/services/authService';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getSession = async () => {
            // 1. Try Real Auth first
            const currentUser = await authService.getCurrentUser();
            if (currentUser) {
                setUser(currentUser);
            } else {
                // 2. Fallback to Simulated Auth (Dev Mode)
                const storedUser = localStorage.getItem('agrow-user');
                if (storedUser) {
                    setUser(JSON.parse(storedUser));
                }
            }
            setLoading(false);
        };

        getSession();

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
            if (session?.user) {
                const currentUser = await authService.getCurrentUser();
                setUser(currentUser);
            } else {
                // Keep simulated user if exists, unless explicit logout
                const storedUser = localStorage.getItem('agrow-user');
                if (!storedUser) setUser(null);
            }
            setLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    const updateUser = async (updates) => {
        if (!user) return;

        // Simulated Update
        if (user.id?.startsWith('simulated-')) {
            const updatedUser = { ...user, ...updates };
            setUser(updatedUser);
            localStorage.setItem('agrow-user', JSON.stringify(updatedUser));
            return;
        }

        const { error } = await authService.updateProfile(user.id, updates);

        if (!error) {
            setUser({ ...user, ...updates });
        } else {
            console.error('Error updating profile:', error);
            alert('Failed to update profile');
        }
    };

    const login = async (credentials) => {
        const { user, error } = await authService.signIn(credentials);
        if (error) throw error;
        // Profile is fetched by onAuthStateChange or we can fetch it here
        return user;
    };

    const signup = async (userData) => {
        const { user, error } = await authService.signUp(userData);
        if (error) throw error;
        return user;
    };

    const simulateLogin = (userData) => {
        setUser(userData);
        localStorage.setItem('agrow-user', JSON.stringify(userData));
        setLoading(false);
    };

    const logout = async () => {
        if (user?.id?.startsWith('simulated-')) {
            localStorage.removeItem('agrow-user');
            setUser(null);
            return;
        }
        await authService.signOut();
        setUser(null);
    };

    return (
        <UserContext.Provider value={{ user, updateUser, login, signup, simulateLogin, logout, loading }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);
