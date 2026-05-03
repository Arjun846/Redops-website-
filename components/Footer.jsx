import styles from './Footer.module.css';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        <div className={styles.brand}>
          <h2>REDOPS</h2>
          <p>Securing your digital frontiers with elite intelligence.</p>
        </div>
        <div className={styles.links}>
          <h3>Quick Links</h3>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/services">Services Overview</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/blogs">Blogs</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className={styles.links}>
          <h3>Our Services</h3>
          <ul>
            <li><Link href="/services/vapt">Network VAPT</Link></li>
            <li><Link href="/services/mobile-pentest">Mobile App Security</Link></li>
            <li><Link href="/services/web-pentest">Web App Security</Link></li>
            <li><Link href="/services/cloud-security">Cloud Security</Link></li>
            <li><Link href="/services/red-teaming">Red Teaming</Link></li>
            <li><Link href="/services/grc">GRC & Compliance</Link></li>
            <li><Link href="/services/iso">ISO 27001</Link></li>
            <li><Link href="/services/webdev">Secure Development</Link></li>
          </ul>
        </div>
        <div className={styles.contact}>
          <h3>Contact</h3>
          <p>Email: contact@redop.com</p>
          <p>Phone: <br/>+91 7025501344<br/>+91 884 880 3631</p>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} Redops. All rights reserved.</p>
      </div>
    </footer>
  );
}
