"use client";

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import styles from './PricePulseChart.module.css';

const mockData = [
    { day: 'Mon', price: 2400 },
    { day: 'Tue', price: 2420 },
    { day: 'Wed', price: 2380 },
    { day: 'Thu', price: 2450 },
    { day: 'Fri', price: 2490 },
    { day: 'Sat', price: 2550 },
    { day: 'Sun', price: 2600 },
];

const PricePulseChart = ({ data = mockData }) => {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>Price Pulse (AI Prediction)</h3>
                <span className={styles.badge}>Live</span>
            </div>

            <div style={{ width: '100%', height: 300, minHeight: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#1a4d2e" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#1a4d2e" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="day" stroke="#e5e7eb" tick={{ fill: '#4b5563', fontSize: 12 }} />
                        <YAxis stroke="#e5e7eb" tick={{ fill: '#4b5563', fontSize: 12 }} domain={['dataMin - 100', 'dataMax + 100']} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e5e7eb', color: '#111827', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}
                            itemStyle={{ color: '#1a4d2e' }}
                        />
                        <ReferenceLine x="Fri" stroke="#d97706" strokeDasharray="3 3" label={{ value: 'Sell Target', position: 'top', fill: '#d97706', fontSize: 12 }} />
                        <Area type="monotone" dataKey="price" stroke="#1a4d2e" strokeWidth={2} fillOpacity={1} fill="url(#colorPrice)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default PricePulseChart;
