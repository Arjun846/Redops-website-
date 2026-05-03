import Link from 'next/link';
import Logo from './Logo';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <Logo width={45} height={45} className={styles.logoSvg} />
          <span className={styles.brandName}>REDOPS</span>
        </Link>
        <ul className={styles.navLinks}>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/blogs">Blogs</Link></li>
          <li><Link href="/contact" className={styles.navBtn}>Contact Us</Link></li>
        </ul>
      </div>
    </nav>
  );
}
