import { supabase } from '@/lib/supabase';

export const cropService = {
    // 1. Fetch Crops for a Farmer (with Pagination)
    async getCropsByFarmer(farmerId, page = 1, limit = 10) {
        try {
            const start = (page - 1) * limit;
            const end = start + limit - 1;

            const { data, count, error } = await supabase
                .from('products')
                .select('*', { count: 'exact' })
                .eq('farmer_id', farmerId)
                .order('created_at', { ascending: false })
                .range(start, end);

            if (error) throw error;
            return { data, count, error: null };
        } catch (error) {
            console.error('Fetch Crops Error:', error);
            return { data: [], count: 0, error };
        }
    },

    // 2. Add New Crop
    async addCrop(cropData) {
        try {
            // Logic Validation
            if (!cropData.name || !cropData.category) {
                return { error: { message: 'Crop Name and Category are required' } };
            }

            // Ensure numeric values are numbers
            const quantity = Number(cropData.quantity);
            const price = Number(cropData.price_per_unit);

            if (isNaN(quantity) || quantity <= 0) {
                return { error: { message: 'Quantity must be a valid positive number' } };
            }
            if (isNaN(price) || price <= 0) {
                return { error: { message: 'Price must be a valid positive number' } };
            }

            const payload = {
                ...cropData,
                quantity,
                price_per_unit: price
            };

            const { data, error } = await supabase
                .from('products')
                .insert([payload])
                .select()
                .single();

            if (error) throw error;
            return { data, error: null };
        } catch (error) {
            console.error('Add Crop Error:', error);
            return { data: null, error };
        }
    },

    // 3. Delete Crop
    async deleteCrop(cropId) {
        try {
            const { error } = await supabase
                .from('products')
                .delete()
                .eq('id', cropId);

            if (error) throw error;
            return { error: null };
        } catch (error) {
            console.error('Delete Crop Error:', error);
            return { error };
        }
    }
};
