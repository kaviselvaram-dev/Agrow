"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import styles from './SplitScreenSection.module.css';

const SplitScreenSection = () => {
    return (
        <section className={styles.container}>
            {/* Left: The Challenge */}
            <div className={styles.leftPanel}>
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className={styles.title}>The Traditional Paradigm</h2>
                    <p className={styles.description}>
                        An archaic system defined by opacity and fragmentation. Layers of intermediaries dilute value, severing the vital connection between harvest and market.
                    </p>
                    <ul className={styles.list}>
                        <li className={styles.listItem}>
                            <div className={styles.icon}><X size={24} /></div>
                            <span>Value dilution via intermediaries</span>
                        </li>
                        <li className={styles.listItem}>
                            <div className={styles.icon}><X size={24} /></div>
                            <span>Opaque pricing structures</span>
                        </li>
                        <li className={styles.listItem}>
                            <div className={styles.icon}><X size={24} /></div>
                            <span>Complete lack of provenance</span>
                        </li>
                    </ul>
                </motion.div>
            </div>

            {/* Right: The Solution */}
            <div className={styles.rightPanel}>
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <h2 className={styles.title}>The Agrow Ecosystem</h2>
                    <p className={styles.description}>
                        A unified digital infrastructure for the modern age. We seamlessly connect production to demand, powered by the immutability of blockchain and the precision of AI.
                    </p>
                    <ul className={styles.list}>
                        <li className={styles.listItem}>
                            <div className={styles.icon}><Check size={24} /></div>
                            <span>Direct, borderless market access</span>
                        </li>
                        <li className={styles.listItem}>
                            <div className={styles.icon}><Check size={24} /></div>
                            <span>Instantaneous, trustless settlements</span>
                        </li>
                        <li className={styles.listItem}>
                            <div className={styles.icon}><Check size={24} /></div>
                            <span>Algorithmic price intelligence</span>
                        </li>
                    </ul>
                </motion.div>
            </div>
        </section>
    );
};

export default SplitScreenSection;
