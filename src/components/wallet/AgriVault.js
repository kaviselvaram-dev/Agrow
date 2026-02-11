"use client";

import React, { useState } from 'react';
import { ShieldCheck, Lock, ExternalLink, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import styles from './AgriVault.module.css';

const AgriVault = () => {
    const [balance, setBalance] = useState(124500);

    return (
        <div className={styles.container}>
            {/* Visual Safe */}
            <div className={styles.safeContainer}>
                <div className={styles.safeOuter}>
                    <div className={styles.safeInner}>
                        <div className={styles.safeDial}>
                            <Lock size={40} className={styles.lockIcon} />
                        </div>
                        <div className={styles.safeDisplay}>
                            <span className={styles.currency}>₹</span>
                            <span className={styles.amount}>{balance.toLocaleString()}</span>
                            <span className={styles.label}>Secured in Escrow</span>
                        </div>
                    </div>
                    <div className={styles.safeDoor} />
                </div>
                <div className={styles.safeGlow} />
            </div>

            {/* Transaction History */}
            <div className={styles.historyContainer}>
                <h3 className={styles.historyTitle}>Recent Transactions</h3>
                <div className={styles.historyList}>
                    {[
                        { type: 'in', desc: "Escrow Deposit (Wheat #8842)", amount: "+₹1,22,500", date: "Today, 10:30 AM", status: "Locked" },
                        { type: 'out', desc: "Logistics Payment (Route #12)", amount: "-₹4,500", date: "Yesterday, 4:15 PM", status: "Released" },
                        { type: 'in', desc: "Escrow Release (Rice #8810)", amount: "+₹85,000", date: "Feb 06, 2026", status: "Completed" },
                    ].map((tx, i) => (
                        <div key={i} className={styles.txRow}>
                            <div className={`${styles.txIcon} ${tx.type === 'in' ? styles.in : styles.out}`}>
                                {tx.type === 'in' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                            </div>
                            <div style={{ flex: 1 }}>
                                <div className={styles.txDesc}>{tx.desc}</div>
                                <div className={styles.txDate}>{tx.date}</div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div className={styles.txAmount}>{tx.amount}</div>
                                <div className={styles.txStatus}>
                                    {tx.status === 'Locked' && <Lock size={10} />} {tx.status}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AgriVault;
