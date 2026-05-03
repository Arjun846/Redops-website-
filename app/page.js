'use client';
import { useState, useEffect } from 'react';
import styles from './page.module.css';
import Link from 'next/link';
import Image from 'next/image';
import GlobeAnimation from '../components/GlobeAnimation';
import TerminalWindow from '../components/TerminalWindow';
import AnimatedQuote from '../components/AnimatedQuote';

export default function Home() {
  const words = ['process.', 'mindset.', 'culture.', 'standard.'];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroGlobeBackground}>
          <GlobeAnimation />
        </div>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <h1 className="animate-fade-in-up stagger-1">
                Security isn't tested in theory.<br />
                It's broken in <span className={styles.highlightGlow}>practice.</span>
              </h1>
              <p className="animate-fade-in-up stagger-2">
                We simulate real-world attacks against your infrastructure before adversaries do. Elite penetration testing. No false positives. Actionable intelligence. Fortify your digital assets with Redops.
              </p>
              
              <div className={`${styles.heroActions} animate-fade-in-up stagger-3`}>
                <Link href="/services" className="btn btn-primary">Explore Services</Link>
                <Link href="/contact" className="btn btn-secondary" style={{marginLeft: '1rem'}}>Get a Quote</Link>
              </div>

              {/* Animated Intro Quote */}
              <div className="animate-fade-in-up stagger-4">
                <AnimatedQuote text="Security is not a product, but a standard." author="Redops" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Motto Section */}
      <section className={styles.mottoSection}>
        <div className="container text-center">
          <h2 className="animate-fade-in-up">The Redops Philosophy</h2>
          <div className={styles.divider}></div>
          <p className={`${styles.mottoText} animate-fade-in-up stagger-1`}>
            "Offense informs defense." By thinking, acting, and executing like the most advanced adversaries, we empower organizations to build unbreachable digital fortresses. We don't just find bugs; we eliminate systemic risks and secure your future.
          </p>
        </div>
      </section>

      {/* Services List on Home */}
      <section className={styles.features}>
        <div className="container">
          <div className={`${styles.featuresHeader} text-center animate-fade-in-up`}>
            <h2>Comprehensive Security Solutions</h2>
            <p>From advanced adversarial simulations to full-scale compliance implementations, our elite team covers every angle of your security posture.</p>
          </div>

          <div className={`${styles.featuresGrid} animate-fade-in-up stagger-1`}>
            
            {/* Service 1 */}
            <Link href="/services/vapt" className={`${styles.featureCard} glass-panel-light`}>
              <TerminalWindow title="nmap-scan.sh" code={`nmap -sS -p- 10.0.0.1/24\n[*] Open port 445\n[+] Exploiting MS17-010`} mini={true} />
              <div className={styles.cardContent}>
                <h3>VAPT</h3>
                <p>Comprehensive Vulnerability Assessment and Penetration Testing. We map your entire external and internal network surface to uncover deeply hidden vulnerabilities that automated scanners miss.</p>
              </div>
            </Link>

            {/* Service 2 */}
            <Link href="/services/mobile-pentest" className={`${styles.featureCard} glass-panel-light`}>
              <TerminalWindow title="frida-hook.js" code={`Java.perform(function() {\n  // Bypass SSL Pinning\n  console.log('[*] Bypassed');\n});`} mini={true} />
              <div className={styles.cardContent}>
                <h3>Mobile Pentest</h3>
                <p>Deep-dive security assessments for iOS and Android mobile applications. We reverse-engineer your binaries, analyze API communications, and secure local storage mechanisms.</p>
              </div>
            </Link>

            {/* Service 3 */}
            <Link href="/services/web-pentest" className={`${styles.featureCard} glass-panel-light`}>
              <TerminalWindow title="burp-suite.txt" code={`POST /api/v1/profile HTTP/1.1\n\n{'role': 'admin'}\n[+] Privilege escalated to ADMIN`} mini={true} />
              <div className={styles.cardContent}>
                <h3>Web Pentest</h3>
                <p>Thorough evaluation of your web applications and APIs against advanced attack vectors like OWASP Top 10, business logic flaws, and zero-day exploitation techniques.</p>
              </div>
            </Link>

            {/* Service 4 */}
            <Link href="/services/grc" className={`${styles.featureCard} glass-panel-light`}>
              <TerminalWindow title="audit.ts" code={`await checkControls('SOC2');\n[+] 144/145 Controls passed.\n[!] S3 bucket misconfigured.`} mini={true} />
              <div className={styles.cardContent}>
                <h3>Governance & Risk</h3>
                <p>Strategic alignment of your cybersecurity posture with business objectives. We build robust governance frameworks, perform risk assessments, and ensure ongoing regulatory compliance.</p>
              </div>
            </Link>

            {/* Service 5 */}
            <Link href="/services/iso" className={`${styles.featureCard} glass-panel-light`}>
              <TerminalWindow title="isms.js" code={`runAudit('ISO_27001');\n[+] Policies Validated\n[*] Ready for Stage 2 Audit.`} mini={true} />
              <div className={styles.cardContent}>
                <h3>ISO Implementation</h3>
                <p>End-to-end guidance for establishing, implementing, and maintaining an Information Security Management System (ISMS) to achieve and retain ISO 27001 certification.</p>
              </div>
            </Link>

            {/* Service 6 */}
            <Link href="/services/webdev" className={`${styles.featureCard} glass-panel-light`}>
              <TerminalWindow title="next.config.js" code={`headers: [\n  { key: 'X-XSS-Protection', value: '1; mode=block' }\n]`} mini={true} />
              <div className={styles.cardContent}>
                <h3>Secure Development</h3>
                <p>We don't just break things; we build them. Our elite development team creates highly performant, custom web applications and e-commerce platforms that are secure-by-design.</p>
              </div>
            </Link>

          </div>
        </div>
      </section>
    </div>
  );
}
