"use client";

import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import styles from './StatsCard.module.css';

const StatsCard = ({ title, value, icon: Icon, trend, trendValue }) => {
    const isPositive = trend === 'up';

    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <span className={styles.title}>{title}</span>
                <div className={styles.iconWrapper}>
                    <Icon size={20} />
                </div>
            </div>

            <div className={styles.value}>{value}</div>

            <div className={`${styles.trend} ${isPositive ? styles.positive : styles.negative}`}>
                {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                <span>{trendValue} vs last month</span>
            </div>
        </div>
    );
};

export default StatsCard;
