'use client';

import Image from 'next/image';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            {/* Background Glow Orbs */}
            <div className={`glow-orb gold ${styles.orbGold}`}></div>
            <div className={`glow-orb green ${styles.orbGreen}`}></div>
            <div className={`glow-orb teal ${styles.orbTeal}`}></div>

            {/* Floating Leaves Animation */}
            <div className={styles.floatingElements}>
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className={styles.leaf}
                        style={{
                            '--delay': `${i * 0.8}s`,
                            '--x': `${Math.random() * 100}%`,
                        } as React.CSSProperties}
                    />
                ))}
            </div>

            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <Image
                        src="/images/main_logo.png"
                        alt="Nusantara Run"
                        width={400}
                        height={150}
                        className={styles.logo}
                        priority
                    />

                    <p className={styles.tagline}>
                        Petualangan Platformer Penuh Aksi di Dunia Nusantara
                    </p>

                    <p className={styles.description}>
                        Berlari, melompat, dan bertarung melewati berbagai rintangan di dunia
                        penuh warna yang terinspirasi dari budaya Indonesia. Hadapi musuh-musuh
                        yang menghalangi jalanmu!
                    </p>

                    <div className={styles.ctaButtons}>
                        <a href="#download" className="btn btn-primary">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.523 2H6.477A4.477 4.477 0 0 0 2 6.477v11.046A4.477 4.477 0 0 0 6.477 22h11.046A4.477 4.477 0 0 0 22 17.523V6.477A4.477 4.477 0 0 0 17.523 2zM12 17.5l-5-5h3V6h4v6.5h3l-5 5z" />
                            </svg>
                            Download Game
                        </a>
                        <a href="#trailer" className="btn btn-glass">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                            Watch Trailer
                        </a>
                    </div>
                </div>

                <div className={styles.videoWrapper} id="trailer">
                    <div className={`glass-card ${styles.videoContainer}`}>
                        <div className={styles.videoPlaceholder}>
                            <video
                                className={styles.video}
                                controls
                                playsInline
                                preload="metadata"
                            >
                                <source src="/videos/trailer.mp4" type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
