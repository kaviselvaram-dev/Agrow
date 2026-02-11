import { supabase } from '@/lib/supabase';

export const orderService = {
    // 1. Create Order
    async createOrder(orderData) {
        try {
            const { data, error } = await supabase
                .from('orders')
                .insert([{
                    ...orderData,
                    status: 'pending',
                    created_at: new Date().toISOString()
                }])
                .select()
                .single();

            if (error) throw error;
            return { data, error: null };
        } catch (error) {
            console.error('Create Order Error:', error);
            return { data: null, error };
        }
    },

    // 2. Get Orders for Buyer (with Pagination)
    async getOrdersByBuyer(buyerId, page = 1, limit = 10) {
        try {
            const start = (page - 1) * limit;
            const end = start + limit - 1;

            const { data, count, error } = await supabase
                .from('orders')
                .select(`
                    *,
                    product:products (name, farmer_id, image_url),
                    farmer:profiles!orders_farmer_id_fkey (full_name)
                `, { count: 'exact' })
                .eq('buyer_id', buyerId)
                .order('created_at', { ascending: false })
                .range(start, end);

            if (error) throw error;
            return { data, count, error: null };
        } catch (error) {
            console.error('Fetch Buyer Orders Error:', error);
            return { data: [], count: 0, error };
        }
    },

    // 3. Get Orders for Farmer
    async getOrdersByFarmer(farmerId) {
        try {
            // This requires the orders table to have a farmer_id column or to join via products
            // For now, assuming direct column or accessible via join
            const { data, error } = await supabase
                .from('orders')
                .select(`
                    *,
                    product:products (name),
                    buyer:profiles!orders_buyer_id_fkey (full_name, location)
                `)
                //.eq('farmer_id', farmerId) // If direct column exists
                // Or filter dynamically if needed
                .order('created_at', { ascending: false });

            if (error) throw error;

            // Client-side filter if needed
            const farmerOrders = data?.filter(order => order.product?.farmer_id === farmerId) || [];

            return { data: farmerOrders, error: null };
        } catch (error) {
            console.error('Fetch Farmer Orders Error:', error);
            return { data: [], error };
        }
    },

    // 4. Update Order Status
    async updateOrderStatus(orderId, status) {
        try {
            const { error } = await supabase
                .from('orders')
                .update({ status })
                .eq('id', orderId);

            if (error) throw error;
            return { error: null };
        } catch (error) {
            console.error('Update Order Status Error:', error);
            return { error };
        }
    }
};
