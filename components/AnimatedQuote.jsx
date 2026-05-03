'use client';
import { useState, useEffect } from 'react';
import styles from './AnimatedQuote.module.css';

export default function AnimatedQuote({ text, author }) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      setDisplayedText(text.substring(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(typingInterval);
        setIsTyping(false);
      }
    }, 60); // Typing speed in ms

    return () => clearInterval(typingInterval);
  }, [text]);

  return (
    <div className={styles.quoteWrapper}>
      <blockquote className={styles.quoteText}>
        <span className={styles.prompt}>&gt; </span>
        {displayedText}
        <span className={`${styles.cursor} ${isTyping ? '' : styles.blink}`}>|</span>
      </blockquote>
      {!isTyping && (
        <div className={`${styles.quoteAuthor} animate-fade-in-up`}>
          — {author}
        </div>
      )}
    </div>
  );
}
