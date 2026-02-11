"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, TrendingDown } from 'lucide-react';
import styles from './PriceIntelligence.module.css';

const PriceIntelligence = ({ crop = "Wheat", currentPrice = 2450, prediction = "up" }) => {
    return (
        <motion.div
            className={styles.widget}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className={styles.header}>
                <h3 className={styles.title}>
                    <Sparkles size={18} color="#6366f1" />
                    AI Price Intelligence
                </h3>
                <span className={styles.badge}>GEMINI POWERED</span>
            </div>

            <div>
                <p className={styles.subText}>Recommended selling price for {crop}</p>
                <div className={styles.priceDisplay}>
                    <span className={styles.price}>₹{currentPrice}</span>
                    <span className={styles.unit}>/ quintal</span>
                </div>
            </div>

            <div className={`${styles.trend} ${prediction === 'up' ? styles.up : styles.down}`}>
                {prediction === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                <span>Expected to rise by 5% in 3 days</span>
            </div>

            <div className={styles.analysis}>
                <p className={styles.analysisText}>
                    <strong>AI Insight:</strong> High demand detected in Tamil Nadu region due to upcoming festivals. Suggest holding for 48 hours for better margin.
                </p>
            </div>
        </motion.div>
    );
};

export default PriceIntelligence;
