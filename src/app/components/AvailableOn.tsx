import styles from './AvailableOn.module.css';

export default function AvailableOn() {
    const platforms = [
        {
            name: 'Google Play',
            icon: (
                <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                    <path d="M3.609 1.814L13.792 12 3.609 22.186a.996.996 0 0 1-.609-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.807 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 9.99l-2.302 2.302-8.634-8.634z" />
                </svg>
            ),
            link: '#',
            available: true,
        },
        {
            name: 'App Store',
            icon: (
                <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
            ),
            link: '#',
            available: false,
        },
        {
            name: 'Windows',
            icon: (
                <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                    <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
                </svg>
            ),
            link: '#',
            available: false,
        },
    ];

    // Double the items for seamless loop
    const scrollItems = [...platforms, ...platforms, ...platforms];

    return (
        <section className={styles.section} id="download">
            <div className="container">
                <h2 className={`heading-md ${styles.title}`}>
                    <span className="text-gradient">Available On</span>
                </h2>
            </div>

            <div className={styles.scrollContainer}>
                <div className={styles.scrollTrack}>
                    {scrollItems.map((platform, index) => (
                        <a
                            key={index}
                            href={platform.link}
                            className={`glass-card ${styles.platformCard} ${!platform.available ? styles.comingSoon : ''}`}
                        >
                            <div className={styles.iconWrapper}>
                                {platform.icon}
                            </div>
                            <div className={styles.platformInfo}>
                                <span className={styles.platformName}>{platform.name}</span>
                                <span className={styles.platformStatus}>
                                    {platform.available ? 'Download Now' : 'Coming Soon'}
                                </span>
                            </div>
                            {platform.available && (
                                <svg className={styles.arrow} viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                                    <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                                </svg>
                            )}
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
