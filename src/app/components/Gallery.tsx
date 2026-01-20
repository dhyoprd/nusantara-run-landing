'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './Gallery.module.css';

// Screenshots - add more as needed
const screenshots = [
    { id: 1, src: '/images/screenshots/screenshot1.jpg', alt: 'Gameplay Screenshot 1' },
    { id: 2, src: '/images/screenshots/screenshot2.jpg', alt: 'Gameplay Screenshot 2' },
    { id: 3, src: '/images/screenshots/screenshot3.jpg', alt: 'Gameplay Screenshot 3' },
    { id: 4, src: '/images/screenshots/screenshot4.jpg', alt: 'Gameplay Screenshot 4' },
    { id: 5, src: '/images/screenshots/screenshot5.jpg', alt: 'Gameplay Screenshot 5' },
    { id: 6, src: '/images/screenshots/screenshot6.jpg', alt: 'Gameplay Screenshot 6' },
];

export default function Gallery() {
    const [activeImage, setActiveImage] = useState<number | null>(null);
    const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

    const handleImageError = (id: number) => {
        setImageErrors(prev => new Set(prev).add(id));
    };

    return (
        <section className={styles.section} id="gallery">
            <div className="container">
                <div className={styles.header}>
                    <h2 className="heading-lg">
                        <span className="text-gradient">Screenshots</span>
                    </h2>
                    <p className={`text-muted ${styles.subtitle}`}>
                        Lihat cuplikan gameplay dari Nusantara Run
                    </p>
                </div>

                <div className={styles.grid}>
                    {screenshots.map((screenshot, index) => (
                        <div
                            key={screenshot.id}
                            className={`glass-card ${styles.imageCard}`}
                            onClick={() => !imageErrors.has(screenshot.id) && setActiveImage(index)}
                            style={{ '--delay': `${index * 0.1}s` } as React.CSSProperties}
                        >
                            <div className={styles.imageContainer}>
                                {imageErrors.has(screenshot.id) ? (
                                    <div className={styles.placeholder}>
                                        <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
                                            <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                                        </svg>
                                        <span>Screenshot {index + 1}</span>
                                    </div>
                                ) : (
                                    <Image
                                        src={screenshot.src}
                                        alt={screenshot.alt}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className={styles.image}
                                        onError={() => handleImageError(screenshot.id)}
                                    />
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {activeImage !== null && !imageErrors.has(screenshots[activeImage].id) && (
                <div className={styles.lightbox} onClick={() => setActiveImage(null)}>
                    <button className={styles.closeBtn} onClick={() => setActiveImage(null)}>
                        <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                        </svg>
                    </button>
                    <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
                        <Image
                            src={screenshots[activeImage].src}
                            alt={screenshots[activeImage].alt}
                            width={1280}
                            height={720}
                            className={styles.lightboxImage}
                        />
                    </div>

                    <div className={styles.lightboxNav}>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setActiveImage((activeImage - 1 + screenshots.length) % screenshots.length);
                            }}
                            className={styles.navBtn}
                        >
                            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                            </svg>
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setActiveImage((activeImage + 1) % screenshots.length);
                            }}
                            className={styles.navBtn}
                        >
                            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                            </svg>
                        </button>
                    </div>
                </div>
            )}

            {/* Background orb */}
            <div className={`glow-orb gold ${styles.bgOrb}`}></div>
        </section>
    );
}
