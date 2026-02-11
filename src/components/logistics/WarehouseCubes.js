"use client";

import React from 'react';
import styles from './WarehouseCubes.module.css';

const WarehouseCubes = () => {
    // Mock inventory data: 1 = Full (Red), 0 = Empty (Green)
    const inventory = [
        [1, 1, 0, 1],
        [0, 1, 1, 0],
        [1, 0, 0, 1],
        [0, 0, 1, 0]
    ];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>Cold Storage A - Live View</h3>
                <div className={styles.legend}>
                    <span className={styles.legendItem}><span className={styles.dotRed} /> Occupied</span>
                    <span className={styles.legendItem}><span className={styles.dotGreen} /> Available</span>
                </div>
            </div>

            <div className={styles.scene}>
                <div className={styles.grid}>
                    {inventory.flat().map((status, index) => (
                        <div key={index} className={`${styles.cube} ${status === 1 ? styles.occupied : styles.available}`}>
                            <div className={styles.face} style={{ transform: 'translateZ(20px)' }}></div>
                            <div className={styles.face} style={{ transform: 'rotateY(180deg) translateZ(20px)' }}></div>
                            <div className={styles.face} style={{ transform: 'rotateY(90deg) translateZ(20px)' }}></div>
                            <div className={styles.face} style={{ transform: 'rotateY(-90deg) translateZ(20px)' }}></div>
                            <div className={styles.face} style={{ transform: 'rotateX(90deg) translateZ(20px)' }}></div>
                            <div className={styles.face} style={{ transform: 'rotateX(-90deg) translateZ(20px)' }}></div>
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.stats}>
                <div className={styles.stat}>
                    <span className={styles.statLabel}>Temperature</span>
                    <span className={styles.statValue}>-18°C</span>
                </div>
                <div className={styles.stat}>
                    <span className={styles.statLabel}>Capacity</span>
                    <span className={styles.statValue}>68%</span>
                </div>
            </div>
        </div>
    );
};

export default WarehouseCubes;
