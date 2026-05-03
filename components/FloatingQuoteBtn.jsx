import Link from 'next/link';
import styles from './FloatingQuoteBtn.module.css';

export default function FloatingQuoteBtn() {
  return (
    <Link href="/contact" className={`${styles.floatBtn} animate-fade-in-up stagger-4`}>
      <div className={styles.iconWrapper}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      </div>
      <span className={styles.text}>Get a Quote</span>
    </Link>
  );
}
