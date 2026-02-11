"use client";

import React from 'react';
import Button from '@/components/Button';
import CropCard from '@/components/CropCard';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { useCrops } from '@/context/CropContext';

export default function MyCropsPage() {
    const { crops } = useCrops();

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>My Crops</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Manage your active listings and storage.</p>
                </div>
                <Link href="/farmer/crops/new">
                    <Button variant="primary" icon={Plus}>List New Crop</Button>
                </Link>
            </div>

            {crops && crops.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
                    {crops.map((crop) => (
                        <CropCard key={crop.id} {...crop} />
                    ))}
                </div>
            ) : (
                <div className="glass" style={{ padding: '60px', textAlign: 'center', borderRadius: '24px' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>No crops listed yet</h3>
                    <p style={{ color: 'var(--color-text-secondary)', marginBottom: '24px' }}>Start by listing your harvest to reach buyers.</p>
                    <Link href="/farmer/crops/new">
                        <Button variant="primary">Add Your First Crop</Button>
                    </Link>
                </div>
            )}
        </div>
    );
}
