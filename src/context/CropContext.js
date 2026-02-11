"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useUser } from './UserContext';
import { cropService } from '@/services/cropService';

const CropContext = createContext();

export const CropProvider = ({ children }) => {
    const { user } = useUser();
    const [crops, setCrops] = useState([]);

    useEffect(() => {
        if (!user) {
            // Optional: Don't clear crops immediately to prevent flicker on refresh if user logic restores it fast
            // setCrops([]); 
            return;
        }

        // Mock Data for Simulated User
        if (user.id?.startsWith('simulated-')) {
            // Check LocalStorage first
            const storedCrops = localStorage.getItem('agrow-simulated-crops');

            if (storedCrops) {
                setCrops(JSON.parse(storedCrops));
            } else {
                // Initial Mock Data
                const mockCrops = [
                    {
                        id: 'mock-1',
                        name: 'Wheat Sharbati',
                        variety: 'Premium',
                        quantity: '5000 kg',
                        price: 2250,
                        description: 'High quality Sharbati wheat, newly harvested.',
                        status: 'listed',
                        image_url: null,
                        created_at: new Date().toISOString()
                    },
                    {
                        id: 'mock-2',
                        name: 'Basmati Rice',
                        variety: '1121 Extra Long',
                        quantity: '2000 kg',
                        price: 4500,
                        description: 'Aged Basmati rice, aromatic and long grain.',
                        status: 'storage',
                        image_url: null,
                        created_at: new Date(Date.now() - 86400000).toISOString()
                    }
                ];
                setCrops(mockCrops);
                localStorage.setItem('agrow-simulated-crops', JSON.stringify(mockCrops));
            }
            return;
        }

        const fetchCrops = async () => {
            const { data, error } = await cropService.getCropsByFarmer(user.id);

            if (data) setCrops(data);
            if (error) console.error('Error fetching crops:', error);
        };

        fetchCrops();
    }, [user]);

    const addCrop = async (cropData) => {
        if (!user) return;

        // Simulated Add
        if (user.id?.startsWith('simulated-')) {
            const newCrop = {
                ...cropData,
                id: `mock-${Date.now()}`,
                farmer_id: user.id,
                created_at: new Date().toISOString(),
                status: 'listed'
            };

            setCrops(prev => {
                const newCrops = [newCrop, ...prev];
                localStorage.setItem('agrow-simulated-crops', JSON.stringify(newCrops));
                return newCrops;
            });
            return;
        }

        const { data, error } = await cropService.addCrop({
            ...cropData,
            farmer_id: user.id
        });

        if (data) {
            setCrops(prev => [data, ...prev]);
        }
        if (error) {
            console.error('Error adding crop:', error);
            alert('Failed to add crop. Check console.');
        }
    };

    const deleteCrop = async (id) => {
        // Simulated Delete
        if (user?.id?.startsWith('simulated-')) {
            setCrops(prev => {
                const newCrops = prev.filter(c => c.id !== id);
                localStorage.setItem('agrow-simulated-crops', JSON.stringify(newCrops));
                return newCrops;
            });
            return;
        }

        const { error } = await cropService.deleteCrop(id);

        if (!error) {
            setCrops(prev => prev.filter(c => c.id !== id));
        } else {
            console.error('Error deleting crop:', error);
            alert('Failed to delete crop');
        }
    };

    return (
        <CropContext.Provider value={{ crops, addCrop, deleteCrop }}>
            {children}
        </CropContext.Provider>
    );
};

export const useCrops = () => useContext(CropContext);
