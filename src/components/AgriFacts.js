"use client";

import React from 'react';

const AgriFacts = () => {
    const facts = [
        { label: "Water Saved", value: "1.2B", unit: "Liters", desc: "Through precision irrigation" },
        { label: "Carbon Offset", value: "450k", unit: "Tons", desc: " via regenerative practices" },
        { label: "Farmers Empowered", value: "85%", unit: "Profit Growth", desc: "Direct-to-consumer model" },
        { label: "Global Reach", value: "12", unit: "Countries", desc: "Connected in the network" }
    ];

    return (
        <section style={{ padding: '100px 24px', background: 'var(--color-background)' }}>
            <div className="container-width">
                <div style={{ marginBottom: '60px', textAlign: 'center' }}>
                    <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>
                        Our Impact
                    </h3>
                    <h2 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--color-text-primary)' }}>
                        Measuring What Matters
                    </h2>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '40px',
                    borderTop: '1px solid var(--color-border)',
                    paddingTop: '60px'
                }}>
                    {facts.map((fact, i) => (
                        <div key={i} style={{ textAlign: 'center', padding: '20px' }}>
                            <div style={{
                                fontSize: '4rem',
                                fontWeight: '800',
                                color: 'var(--color-primary)',
                                lineHeight: '1',
                                marginBottom: '12px'
                            }}>
                                {fact.value}
                            </div>
                            <div style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--color-text-primary)', marginBottom: '8px' }}>
                                {fact.unit}
                            </div>
                            <div style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', maxWidth: '200px', margin: '0 auto' }}>
                                {fact.label} {fact.desc}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AgriFacts;
