"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import styles from './HeroSection.module.css';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';

const HeroSection = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.content}>
                <motion.h1
                    className={styles.headline}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    The operating system for modern agriculture.
                </motion.h1>

                <motion.p
                    className={styles.subheadline}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    Connecting farmers, buyers, and logistics in one seamless, decentralized network.
                    Simple. Transparent. Powerful.
                </motion.p>

                <motion.div
                    className={styles.ctaGroup}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                    <Link href="/onboarding">
                        <Button variant="primary" style={{ borderRadius: '50px', padding: '16px 32px' }}>
                            Start for free
                        </Button>
                    </Link>
                    <Link href="https://youtu.be/yq47hEwg3Iw?si=wQhEqpJhkdD3htEa" target="_blank">
                        <Button variant="outline" style={{ borderRadius: '50px', padding: '16px 32px', borderColor: '#e5e7eb' }}>
                            <Play size={16} fill="currentColor" style={{ marginRight: '8px' }} /> Watch Video
                        </Button>
                    </Link>
                </motion.div>
            </div>

            <motion.div
                className={styles.heroImageContainer}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
                {/* Placeholder for high-quality video/image */}
                <div style={{ width: '100%', height: '100%', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    <img
                        src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2940&auto=format&fit=crop"
                        alt="Agriculture"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{ position: 'absolute', bottom: '40px', left: '40px', color: 'white', textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
                        <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>Shot on location</p>
                        <p style={{ fontWeight: '600' }}>Punjab, India</p>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default HeroSection;
