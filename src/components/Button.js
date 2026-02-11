"use client";

import React from 'react';
import { motion } from 'framer-motion';
import styles from './Button.module.css';

const Button = ({
    children,
    variant = 'primary',
    fullWidth = false,
    onClick,
    className = '',
    ...props
}) => {
    return (
        <motion.button
            className={`${styles.button} ${styles[variant]} ${fullWidth ? styles.fullWidth : ''} ${className}`}
            onClick={onClick}
            whileTap={{ scale: 0.98 }}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
