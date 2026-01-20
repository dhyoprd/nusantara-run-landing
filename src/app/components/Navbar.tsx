'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <Image 
            src="/images/main_logo.png" 
            alt="Nusantara Run" 
            width={150} 
            height={50}
            priority
          />
        </Link>
        
        <div className={styles.navLinks}>
          <Link href="#features" className={styles.navLink}>Features</Link>
          <Link href="#gallery" className={styles.navLink}>Gallery</Link>
          <Link href="#download" className={styles.navLink}>Download</Link>
        </div>
        
        <a href="#download" className={`btn btn-primary ${styles.ctaBtn}`}>
          Play Now
        </a>
      </div>
    </nav>
  );
}
