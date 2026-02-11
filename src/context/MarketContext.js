"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

const MarketContext = createContext();

export const MarketProvider = ({ children }) => {
    const [prices, setPrices] = useState([]);

    useEffect(() => {
        // Initial fetch
        const fetchPrices = async () => {
            const { data } = await supabase.from('market_prices').select('*');
            if (data) setPrices(data);
            // Fallback for demo if empty
            else setPrices([
                { id: 1, crop_name: 'Wheat', price: 2150, trend: +1.5, location: 'Punjab' },
                { id: 2, crop_name: 'Rice', price: 3400, trend: -0.8, location: 'Haryana' },
            ]);
        };

        fetchPrices();

        // Realtime subscription
        const channel = supabase
            .channel('market_prices')
            .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'market_prices' }, (payload) => {
                setPrices(current => current.map(item => item.id === payload.new.id ? payload.new : item));
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    return (
        <MarketContext.Provider value={{ prices }}>
            {children}
        </MarketContext.Provider>
    );
};

export const useMarket = () => useContext(MarketContext);
