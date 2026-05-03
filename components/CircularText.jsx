'use client';
import { Caveat } from 'next/font/google';
import styles from './CircularText.module.css';

const caveat = Caveat({ subsets: ['latin'], weight: '700' });

export default function CircularText({ text }) {
  const characters = text.split('');
  const degree = 360 / characters.length;

  return (
    <div className={`${styles.circularWrapper} ${caveat.className}`}>
      <div className={styles.circle}>
        {characters.map((char, i) => (
          <span
            key={i}
            className={styles.char}
            style={{ transform: `rotate(${i * degree}deg)` }}
          >
            {char}
          </span>
        ))}
      </div>
      {/* Center dot or icon can go here */}
      <div className={styles.centerDot}></div>
    </div>
  );
}
