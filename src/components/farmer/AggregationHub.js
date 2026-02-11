"use client";

import React from 'react';
import Link from 'next/link';
import { Users, Truck, ArrowRight } from 'lucide-react';
import styles from './AggregationHub.module.css';

const AggregationHub = () => {
    const currentVolume = 7.2;
    const targetVolume = 10;
    const progress = (currentVolume / targetVolume) * 100;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Users size={20} className={styles.icon} />
                    <h3 className={styles.title}>Aggregation Hub</h3>
                </div>
                <span className={styles.status}>Active Group</span>
            </div>

            <div className={styles.lobby}>
                <div className={styles.lobbyHeader}>
                    <span>Group Goal: 10 Tons (Wheat)</span>
                    <span>{currentVolume} / {targetVolume} Tons</span>
                </div>

                <div className={styles.progressBarBg}>
                    <div className={styles.progressBarFill} style={{ width: `${progress}%` }}>
                        <div className={styles.glow} />
                    </div>
                </div>

                <p className={styles.subtext}>2.8 Tons needed to unlock bulk pricing (+15% premium)</p>
            </div>

            <div className={styles.participants}>
                {[
                    { name: "You", qty: "2.0T", time: "Just now" },
                    { name: "Suresh K.", qty: "3.5T", time: "2h ago" },
                    { name: "Anita D.", qty: "1.7T", time: "5h ago" },
                ].map((p, i) => (
                    <div key={i} className={styles.participantRow}>
                        <div className={styles.avatar}>{p.name[0]}</div>
                        <div style={{ flex: 1 }}>
                            <div className={styles.pName}>{p.name}</div>
                            <div className={styles.pTime}>{p.time}</div>
                        </div>
                        <div className={styles.pQty}>{p.qty}</div>
                    </div>
                ))}
            </div>

            <Link href="/farmer/groups" style={{ width: '100%' }}>
                <button className={styles.joinBtn}>
                    View Full Group <ArrowRight size={16} />
                </button>
            </Link>
        </div>
    );
};

export default AggregationHub;
