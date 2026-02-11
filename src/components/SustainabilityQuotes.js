"use client";

import React from 'react';
import { motion } from 'framer-motion';

const SustainabilityQuotes = () => {
    const quotes = [
        {
            text: "The ultimate goal of farming is not the growing of crops, but the cultivation and perfection of human beings.",
            author: "Masanobu Fukuoka",
            role: "The One-Straw Revolution"
        },
        {
            text: "To forget how to dig the earth and to tend the soil is to forget ourselves.",
            author: "Mahatma Gandhi",
            role: "Visionary"
        }
    ];

    return (
        <section style={{
            padding: '120px 24px',
            background: 'var(--color-surface)',
            textAlign: 'center',
            borderTop: '1px solid var(--color-border)',
            borderBottom: '1px solid var(--color-border)'
        }}>
            <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '100px' }}>
                {quotes.map((quote, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.2 }}
                    >
                        <h2 style={{
                            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                            fontWeight: '300',
                            lineHeight: '1.4',
                            color: 'var(--color-text-primary)',
                            marginBottom: '32px',
                            fontFamily: 'Georgia, serif',
                            fontStyle: 'italic'
                        }}>
                            &ldquo;{quote.text}&rdquo;
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                                {quote.author}
                            </span>
                            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', fontStyle: 'italic' }}>
                                {quote.role}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default SustainabilityQuotes;
