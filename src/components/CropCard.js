"use client";

import React from 'react';
import Link from 'next/link';
import { MapPin, User, ShieldCheck, ArrowRight } from 'lucide-react';
import Button from './Button';
import styles from './CropCard.module.css';

const CropCard = ({ name, crop, farmer, location, price, quantity, sustainable }) => {
    // Handle both 'name' and 'crop' props for backward compatibility or different data sources
    const cropName = name || crop || 'Unknown Crop';

    return (
        <div className={styles.card}>
            <div className={styles.imagePlaceholder}>
                {/* In real app, would be an Image */}
                <div className={styles.icon}>
                    {cropName.includes('Wheat') ? '🌾' : cropName.includes('Rice') ? '🍚' : '🥔'}
                </div>
            </div>

            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.title}>{cropName}</h3>
                    <span className={styles.price}>₹{price}/q</span>
                </div>

                <div className={styles.details}>
                    <div className={styles.row}>
                        <User size={16} /> {farmer}
                    </div>
                </div>

                <div className={styles.details}>
                    <div className={styles.row}>
                        <MapPin size={16} /> {location}
                    </div>
                    <div className={styles.row}>
                        <strong>Qty:</strong> {quantity}t
                    </div>
                </div>

                <div className={styles.badges}>
                    <span className={styles.badge}>Grade A</span>
                    {sustainable && (
                        <span className={`${styles.badge} ${styles.sustainable}`}>Sustainable</span>
                    )}
                </div>
            </div>

            <div className={styles.footer}>
                <Link href="/buyer/trace/1">
                    <div className={styles.verified}>
                        <ShieldCheck size={16} color="var(--color-success)" />
                        <span style={{ textDecoration: 'underline', textDecorationColor: 'rgba(16, 185, 129, 0.3)' }}>Blockchain Verified</span>
                    </div>
                </Link>
                <Link href="/buyer/orders/new">
                    <Button variant="primary" style={{ padding: '8px 20px', fontSize: '0.9rem', borderRadius: '20px' }}>
                        Buy <ArrowRight size={16} style={{ marginLeft: '4px' }} />
                    </Button>
                </Link>
            </div>
        </div>
    );
};

export default CropCard;
