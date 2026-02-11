"use client";

import React from 'react';
import Link from 'next/link';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';
import Button from '@/components/Button';
import { orderService } from '@/services/orderService';
import { useUser } from '@/context/UserContext';

export default function MyOrdersPage() {
    const { user } = useUser();
    const [orders, setOrders] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchOrders = async () => {
            if (!user) return;

            // Simulated fallback for dev demo if needed, but trying real service first
            if (user.id?.startsWith('simulated-')) {
                setOrders([
                    { id: 'ORD-MOCK-1', crop: 'Wheat - Sharbati (Mock)', farmer: 'Ramesh (Mock)', quantity: '5000 kg', price: '₹1,22,500', date: '2024-10-15', status: 'In Transit', trackingId: '1' },
                ]);
                setLoading(false);
                return;
            }

            const { data, error } = await orderService.getOrdersByBuyer(user.id);
            if (data) {
                setOrders(data.map(order => ({
                    id: order.id,
                    crop: order.product?.name || 'Unknown Crop',
                    farmer: order.farmer?.full_name || 'Unknown Farmer',
                    quantity: order.quantity + ' kg', // Assuming quantity is number
                    price: '₹' + order.total_amount,
                    date: new Date(order.created_at).toLocaleDateString(),
                    status: order.status,
                    trackingId: order.id
                })));
            }
            setLoading(false);
        };

        fetchOrders();
    }, [user]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'In Transit': return '#3b82f6';
            case 'Delivered': return 'var(--color-success)';
            case 'Processing': return '#f59e0b';
            case 'pending': return '#f59e0b'; // Handle lowercase from DB
            case 'confirmed': return '#3b82f6';
            default: return 'var(--color-text-secondary)';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'In Transit': return <Truck size={16} />;
            case 'Delivered': return <CheckCircle size={16} />;
            case 'Processing': return <Clock size={16} />;
            case 'pending': return <Clock size={16} />;
            case 'confirmed': return <Truck size={16} />;
            default: return <Package size={16} />;
        }
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>My Orders</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Track and manage your purchases.</p>
                </div>
                <Link href="/buyer/market">
                    <Button variant="primary" icon={Package}>Browse Marketplace</Button>
                </Link>
            </div>

            <div style={{ display: 'grid', gap: '24px' }}>
                {orders.map((order) => (
                    <div key={order.id} className="glass" style={{ padding: '24px', borderRadius: '16px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '24px', justifyContent: 'space-between' }}>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: '300px' }}>
                            <div style={{
                                width: '64px',
                                height: '64px',
                                background: 'rgba(0,0,0,0.05)',
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.5rem'
                            }}>
                                📦
                            </div>
                            <div>
                                <h3 style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '4px' }}>{order.crop}</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Order ID: {order.id}</p>
                                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Placed on {order.date}</p>
                            </div>
                        </div>

                        <div style={{ minWidth: '150px' }}>
                            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Farmer</p>
                            <p style={{ fontWeight: '600' }}>{order.farmer}</p>
                        </div>

                        <div style={{ minWidth: '150px' }}>
                            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Total Amount</p>
                            <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{order.price}</p>
                            <p style={{ fontSize: '0.85rem', opacity: 0.8 }}>{order.quantity}</p>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <div style={{
                                padding: '6px 16px',
                                borderRadius: '20px',
                                background: order.status === 'Delivered' ? 'rgba(16, 185, 129, 0.1)' : order.status === 'Processing' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                                color: getStatusColor(order.status),
                                fontWeight: '600',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                fontSize: '0.9rem'
                            }}>
                                {getStatusIcon(order.status)}
                                {order.status}
                            </div>

                            <Link href={`/buyer/trace/${order.trackingId}`}>
                                <Button variant="outline" size="sm">Track Order</Button>
                            </Link>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
}
