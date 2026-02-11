import { supabase } from '@/lib/supabase';

export const marketService = {
    // 1. Fetch Current Market Prices
    async getMarketPrices() {
        try {
            const { data, error } = await supabase
                .from('market_prices')
                .select('*')
                .order('crop_name', { ascending: true });

            if (error) throw error;
            return { data, error: null };
        } catch (error) {
            console.error('Fetch Market Prices Error:', error);
            return { data: [], error };
        }
    },

    // 2. Subscribe to Real-time Updates
    subscribeToPrices(callback) {
        return supabase
            .channel('market_prices_realtime')
            .on(
                'postgres_changes',
                { event: 'UPDATE', schema: 'public', table: 'market_prices' },
                (payload) => callback(payload.new)
            )
            .subscribe();
    },

    // 3. Fetch Price History (for Charts)
    async getPriceHistory(cropName) {
        try {
            const { data, error } = await supabase
                .from('price_history')
                .select('date, price')
                .eq('crop_name', cropName)
                .order('date', { ascending: true })
                .limit(7);

            if (error) throw error;
            return { data, error: null };
        } catch (error) {
            console.error('Fetch Price History Error:', error);
            return { data: [], error };
        }
    }
};
