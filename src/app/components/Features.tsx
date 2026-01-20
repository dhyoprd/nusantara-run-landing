'use client';

import { useEffect, useRef } from 'react';
import styles from './Features.module.css';

const features = [
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5 5.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S12 3.17 12 4s.67 1.5 1.5 1.5zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6a2.145 2.145 0 0 0-2.65-.84L6 8.3V13h2V9.6l1.8-.7" />
            </svg>
        ),
        title: 'Aksi Platformer',
        description: 'Berlari tanpa henti melewati rintangan yang menantang dengan gameplay yang adiktif.',
        color: 'gold',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
        ),
        title: 'Tema Nusantara',
        description: 'Jelajahi dunia yang terinspirasi oleh keindahan Candi Borobudur dan hutan Kalimantan.',
        color: 'green',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 2v11h3v9l7-12h-4l4-8z" />
            </svg>
        ),
        title: 'Power-ups',
        description: 'Kumpulkan berbagai power-up untuk meningkatkan kemampuan karaktermu.',
        color: 'teal',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.58 16.09l-1.09-7.66A3.996 3.996 0 0 0 16.53 5H7.47a3.996 3.996 0 0 0-3.96 3.43l-1.09 7.66C2.2 17.63 3.39 19 4.94 19h.06c.83 0 1.58-.34 2.12-.9L8 17.22V21h8v-3.78l.88.88c.54.56 1.29.9 2.12.9h.06c1.55 0 2.74-1.37 2.52-2.91zM11 10H9v2H8v-2H6V9h2V7h1v2h2v1zm5.75 2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75.75.34.75.75-.34.75-.75.75zm1.5-2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75.75.34.75.75-.34.75-.75.75z" />
            </svg>
        ),
        title: 'Kontrol Mudah',
        description: 'Kontrol sederhana yang responsif, sempurna untuk mobile gaming.',
        color: 'gold',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
            </svg>
        ),
        title: 'Hadapi Musuh',
        description: 'Tembak atau hindari berbagai musuh yang menghalangi perjalananmu.',
        color: 'green',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
            </svg>
        ),
        title: 'Leaderboard',
        description: 'Bersaing dengan pemain lain dan raih peringkat tertinggi.',
        color: 'teal',
    },
];

export default function Features() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add(styles.visible);
                    }
                });
            },
            { threshold: 0.1 }
        );

        const cards = sectionRef.current?.querySelectorAll(`.${styles.featureCard}`);
        cards?.forEach((card) => observer.observe(card));

        return () => observer.disconnect();
    }, []);

    return (
        <section className={styles.section} id="features" ref={sectionRef}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className="heading-lg">
                        Fitur <span className="text-gradient">Unggulan</span>
                    </h2>
                    <p className={`text-muted ${styles.subtitle}`}>
                        Rasakan pengalaman bermain yang tak terlupakan dengan fitur-fitur menarik
                    </p>
                </div>

                <div className={styles.grid}>
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={`glass-card ${styles.featureCard}`}
                            style={{ '--delay': `${index * 0.1}s` } as React.CSSProperties}
                        >
                            <div className={`${styles.iconWrapper} ${styles[feature.color]}`}>
                                {feature.icon}
                            </div>
                            <h3 className={styles.featureTitle}>{feature.title}</h3>
                            <p className={styles.featureDescription}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Background decoration */}
            <div className={`glow-orb green ${styles.bgOrb}`}></div>
        </section>
    );
}
