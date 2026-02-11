"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <Link href="/" className={styles.logo}>
                Agrow.
            </Link>

            <div className={styles.links}>
                <a href="/#information" className={styles.link}>Information</a>
                <a href="/#pricing" className={styles.link}>Pricing</a>
                <Link href="/onboarding" className={styles.link}>Login</Link>
            </div>
        </nav>
    );
};

export default Navbar;
