"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import styles from './RoleCard.module.css';

const RoleCard = ({ title, description, icon: Icon, href, index, onClick }) => {
    // In a real app these would be actual image URLs. Using gradient placeholders for now.
    const getGradient = (idx) => {
        switch (idx) {
            case 0: return "linear-gradient(to bottom, #000, #064e3b)"; // Farmer
            case 1: return "linear-gradient(to bottom, #000, #78350f)"; // Buyer
            case 2: return "linear-gradient(to bottom, #000, #1e3a8a)"; // Logistics
            default: return "#000";
        }
    }

    const CardContent = (
        <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <div
                className={styles.bgImage}
                style={{ background: getGradient(index) }}
            />

            <div className={styles.content}>
                <div className={styles.icon}>
                    <Icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.description}>{description}</p>

                <div className={styles.cta}>
                    Enter Portal <ArrowRight size={16} />
                </div>
            </div>
        </motion.div>
    );

    // If onClick provided (Authentication wrap), use div
    if (onClick) {
        return (
            <div onClick={onClick} style={{ cursor: 'pointer' }}>
                {CardContent}
            </div>
        );
    }

    // Default Link behavior
    return (
        <Link href={href || '#'} style={{ textDecoration: 'none' }}>
            {CardContent}
        </Link>
    );
};

export default RoleCard;
