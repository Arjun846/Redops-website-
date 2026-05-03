import styles from './page.module.css';

export default function Contact() {
  return (
    <div className="animate-fade-in-up">
      <header className={styles.header}>
        <div className={`container ${styles.headerContainer}`}>
          <h1 className="stagger-1">Contact Us</h1>
          <p className="stagger-2">Get in touch to secure your digital future.</p>
        </div>
      </header>

      <section className={styles.contactSection}>
        <div className={`container ${styles.contactContainer}`}>
          <div className={`${styles.contactInfo} stagger-3`}>
            <h2>Let's Talk Security</h2>
            <p>Whether you need a comprehensive penetration test, ISO compliance guidance, or a secure web application, our elite team is ready to help.</p>
            
            <div className={styles.infoBlock}>
              <div className={styles.icon}>📍</div>
              <div>
                <h3>Global Headquarters</h3>
                <p>123 Cyber Avenue, Suite 400<br/>Tech District, CA 90210</p>
              </div>
            </div>
            
            <div className={styles.infoBlock}>
              <div className={styles.icon}>✉️</div>
              <div>
                <h3>Email Us</h3>
                <p>info@redops.com<br/>support@redops.com</p>
              </div>
            </div>
            
            <div className={styles.infoBlock}>
              <div className={styles.icon}>📞</div>
              <div>
                <h3>Call Us</h3>
                <p>+1 (800) SECURE-ME<br/>+1 (555) 123-4567</p>
              </div>
            </div>
          </div>

          <div className={`${styles.formWrapper} glass-panel-light stagger-4`}>
            <h2>Send a Message</h2>
            <form className={styles.contactForm}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" placeholder="John Doe" required />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email">Work Email</label>
                <input type="email" id="email" placeholder="john@company.com" required />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="service">Service Needed</label>
                <select id="service" required>
                  <option value="">Select a service...</option>
                  <option value="vapt">VAPT</option>
                  <option value="mobile">Mobile Pentest</option>
                  <option value="web">Web Pentest</option>
                  <option value="grc">GRC & Compliance</option>
                  <option value="dev">Website Development</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5" placeholder="Tell us about your project..." required></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-full">Send Request</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
