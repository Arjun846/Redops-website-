import styles from './page.module.css';

export default function About() {
  return (
    <div className="animate-fade-in-up">
      <div className="container" style={{paddingTop: '6rem', paddingBottom: '3rem'}}>
        <h1 className="stagger-1">About Redops</h1>
        <p className="stagger-2" style={{marginTop: '1rem', fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '800px'}}>
          We are an elite collective of adversarial thinkers, penetration testers, and security engineers. 
          Our mission is to outpace adversaries and build unbreachable digital fortresses for our clients.
        </p>
      </div>

      <section className={styles.section} style={{padding: '4rem 0', backgroundColor: 'var(--bg-light)'}}>
        <div className="container">
          <div className={styles.grid}>
            <div className={`stagger-1 ${styles.contentBlock}`}>
              <h2 style={{color: 'var(--primary-red)', marginBottom: '1rem'}}>Our Mission</h2>
              <p>In a landscape where automated scanners are no longer sufficient, Redops was founded on a singular principle: <strong>Offense informs defense.</strong> We believe that the only way to truly secure an infrastructure is to attack it with the same creativity, persistence, and skill as a motivated nation-state actor.</p>
              <p style={{marginTop: '1rem'}}>Our goal is not to hand you an automated PDF report filled with false positives. Our goal is to find the hidden pivot points, exploit the complex business logic flaws, and provide actionable remediation strategies that elevate your entire security posture.</p>
            </div>
            
            <div className={`stagger-2 ${styles.contentBlock}`}>
              <h2 style={{color: 'var(--primary-red)', marginBottom: '1rem'}}>The Team</h2>
              <p>The Redops team is composed of dedicated security professionals holding key certifications (CEH, CND, CompTIA Security+). We are passionate red teamers, security researchers, and compliance consultants who have real-world experience securing local businesses, growing startups, and boutique agencies.</p>
              <ul style={{marginTop: '1rem', listStyle: 'none', padding: 0}}>
                <li style={{marginBottom: '0.5rem'}}>✓ <strong>Continuous Research:</strong> We actively discover zero-days and contribute to the infosec community.</li>
                <li style={{marginBottom: '0.5rem'}}>✓ <strong>Bespoke Tooling:</strong> We don't rely on off-the-shelf scanners. We build custom payloads for your specific environment.</li>
                <li>✓ <strong>Boardroom Ready:</strong> We translate technical vulnerabilities into executive risk metrics.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} style={{padding: '6rem 0'}}>
        <div className="container text-center">
          <h2 className="stagger-1">Ready to secure your perimeter?</h2>
          <p className="stagger-2" style={{marginTop: '1rem', color: 'var(--text-muted)', marginBottom: '2rem'}}>Partner with Redops to uncover vulnerabilities before adversaries do.</p>
          <a href="/contact" className="btn btn-primary stagger-3">Contact Our Team</a>
        </div>
      </section>
    </div>
  );
}
