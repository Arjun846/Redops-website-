import styles from './page.module.css';
import Image from 'next/image';
import Link from 'next/link';
import TerminalWindow from '../../components/TerminalWindow';

export default function Services() {
  return (
    <div className="animate-fade-in-up">
      <header className={styles.header}>
        <div className={`container text-center ${styles.headerContainer}`}>
          <h1 className="stagger-1">Offensive Security Operations</h1>
          <p className="stagger-2" style={{ maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
            Our elite methodologies dissect and secure your digital infrastructure. We combine advanced adversarial tactics, continuous research, and battle-tested frameworks to identify critical vulnerabilities before they can be exploited. From bespoke penetration testing to comprehensive GRC alignment, our tailored security solutions ensure your digital assets remain unbreachable in an ever-evolving threat landscape.
          </p>
        </div>
      </header>

      {/* Cyber Security Solutions Section */}
      <section className={styles.serviceSection}>
        <div className="container">
          
          <div className={`${styles.categoryHeader} animate-fade-in-up`}>
            <h2>Cybersecurity Operations</h2>
            <div className={styles.categoryDivider}></div>
            <p className={styles.categoryDescription}>
              Our core offensive and defensive cybersecurity services. We simulate the world's most sophisticated threat actors to uncover systemic vulnerabilities across your entire digital infrastructure. From deep-dive web application penetration testing to full-scale ISO 27001 compliance implementations, we provide end-to-end security solutions for modern enterprises.
            </p>
          </div>

          <div className={`${styles.grid} animate-fade-in-up stagger-1`}>
            
            {/* Service 1 */}
            <Link href="/services/vapt" className={`${styles.card} glass-panel-light`}>
              <TerminalWindow title="nmap-scan.sh" code={`nmap -sS -p- 10.0.0.1/24\n[*] Open port 445\n[+] Exploiting MS17-010`} mini={true} />
              <div className={styles.cardContent}>
                <h3>Network VAPT</h3>
                <p>We execute military-grade black-box, gray-box, and white-box penetration tests across your entire external perimeter and internal networks. Discover hidden misconfigurations, unpatched zero-days, and internal pivot points before the adversaries do.</p>
                <ul className={styles.featureList}>
                  <li>✓ Active Directory Exploitation</li>
                  <li>✓ Lateral Movement Simulation</li>
                  <li>✓ Cloud Infrastructure Audits</li>
                  <li>✓ Zero-Trust Architecture Review</li>
                  <li>✓ Advanced Persistent Threat (APT) Emulation</li>
                  <li>✓ Wireless & Rogue Device Assessments</li>
                </ul>
              </div>
            </Link>

            {/* Service 2 */}
            <Link href="/services/mobile-pentest" className={`${styles.card} glass-panel-light`}>
              <TerminalWindow title="frida-hook.js" code={`Java.perform(function() {\n  // Bypass SSL Pinning\n  console.log('[*] Bypassed');\n});`} mini={true} />
              <div className={styles.cardContent}>
                <h3>Mobile Application Security</h3>
                <p>Comprehensive dynamic and static analysis (DAST/SAST) of iOS and Android applications. We reverse-engineer APKs and IPAs to find hardcoded secrets, insecure APIs, and bypass jailbreak detections.</p>
                <ul className={styles.featureList}>
                  <li>✓ Binary Reversing & Decompilation</li>
                  <li>✓ API Traffic Interception & Tampering</li>
                  <li>✓ Insecure Data Storage Analysis</li>
                  <li>✓ IPC Mechanism Vulnerabilities</li>
                  <li>✓ Runtime Manipulation & Hooking</li>
                  <li>✓ Biometric Authentication Bypasses</li>
                </ul>
              </div>
            </Link>

            {/* Service 3 */}
            <Link href="/services/web-pentest" className={`${styles.card} glass-panel-light`}>
              <TerminalWindow title="burp-suite.txt" code={`POST /api/v1/profile HTTP/1.1\n\n{'role': 'admin'}\n[+] Privilege escalated to ADMIN`} mini={true} />
              <div className={styles.cardContent}>
                <h3>Web Application Penetration</h3>
                <p>Deep manual testing of complex web applications. We go beyond automated scanners to chain vulnerabilities like SSRF, XSS, and IDOR, demonstrating critical business impact and data exfiltration scenarios.</p>
                <ul className={styles.featureList}>
                  <li>✓ Complex Business Logic Abuse</li>
                  <li>✓ Authentication & Authorization Bypasses</li>
                  <li>✓ Zero-Day Scenario Testing</li>
                  <li>✓ Advanced Injection Attacks (SQLi, NoSQLi)</li>
                  <li>✓ Client-Side Exploitation (DOM XSS)</li>
                  <li>✓ Deep API & GraphQL Security Audits</li>
                </ul>
              </div>
            </Link>

            {/* Service 4 */}
            <Link href="/services/cloud-security" className={`${styles.card} glass-panel-light`}>
              <TerminalWindow title="aws-enum.sh" code={`aws s3 ls --profile pentest\n[!] Public Bucket Found\n[*] Dumping sensitive IAM keys...`} mini={true} />
              <div className={styles.cardContent}>
                <h3>Cloud Security Assessments</h3>
                <p>In-depth architectural reviews and penetration testing across AWS, Azure, and GCP environments. We identify IAM misconfigurations, exposed storage, and container escape vectors to secure your cloud-native infrastructure.</p>
                <ul className={styles.featureList}>
                  <li>✓ IAM Privilege Escalation Checks</li>
                  <li>✓ Kubernetes & Docker Security</li>
                  <li>✓ Serverless Function Auditing</li>
                  <li>✓ Cloud Posture Management (CSPM)</li>
                  <li>✓ VPC Network Segmentation Reviews</li>
                  <li>✓ CI/CD Pipeline Security</li>
                </ul>
              </div>
            </Link>

            {/* Service 5 */}
            <Link href="/services/red-teaming" className={`${styles.card} glass-panel-light`}>
              <TerminalWindow title="c2-beacon.py" code={`import cobaltstrike\n[+] Beacon active (PID: 1337)\n[*] Establishing persistent C2 tunnel`} mini={true} />
              <div className={styles.cardContent}>
                <h3>Red Teaming Operations</h3>
                <p>Full-spectrum, objective-based adversarial simulations. We test your Blue Team's detection and response capabilities by deploying advanced social engineering, physical intrusion tactics, and stealthy malware.</p>
                <ul className={styles.featureList}>
                  <li>✓ Phishing & Spear-Phishing Campaigns</li>
                  <li>✓ Physical Security Bypasses</li>
                  <li>✓ Custom Malware & C2 Development</li>
                  <li>✓ Insider Threat Emulation</li>
                  <li>✓ Blue Team Evasion Tactics</li>
                  <li>✓ Open-Source Intelligence (OSINT)</li>
                </ul>
              </div>
            </Link>

            {/* Service 6 */}
            <Link href="/services/grc" className={`${styles.card} glass-panel-light`}>
              <TerminalWindow title="audit.ts" code={`await checkControls('SOC2');\n[+] 144/145 Controls passed.\n[!] S3 bucket misconfigured.`} mini={true} />
              <div className={styles.cardContent}>
                <h3>GRC & Compliance</h3>
                <p>Governance, Risk, and Compliance alignment tailored for fast-moving tech companies. We translate complex technical risks into boardroom-ready metrics, bridging the gap between security engineering and executive strategy.</p>
                <ul className={styles.featureList}>
                  <li>✓ Comprehensive Risk Assessments</li>
                  <li>✓ Security Architecture Review</li>
                  <li>✓ 3rd-Party Vendor Risk Management</li>
                  <li>✓ GDPR & CCPA Data Privacy Mapping</li>
                  <li>✓ Threat Intelligence Integration</li>
                  <li>✓ Executive Cybersecurity Strategy</li>
                </ul>
              </div>
            </Link>

            {/* Service 7 */}
            <Link href="/services/iso" className={`${styles.card} glass-panel-light`}>
              <TerminalWindow title="isms.js" code={`runAudit('ISO_27001');\n[+] Policies Validated\n[*] Ready for Stage 2 Audit.`} mini={true} />
              <div className={styles.cardContent}>
                <h3>ISO 27001 Implementation</h3>
                <p>From zero to full certification. We guide you through building a robust ISMS, defining exact scopes, conducting rigorous internal audits, and preparing your organization to flawlessly defend against the final Stage 2 certification.</p>
                <ul className={styles.featureList}>
                  <li>✓ Comprehensive Gap Analysis</li>
                  <li>✓ Bespoke ISMS Policy Creation</li>
                  <li>✓ External Audit Defense Strategy</li>
                  <li>✓ Asset Management & Risk Treatment</li>
                  <li>✓ Continuous Compliance Monitoring</li>
                  <li>✓ Employee Security Awareness Training</li>
                </ul>
              </div>
            </Link>
          </div>
          
          <div style={{height: '6rem'}}></div>

          <div className={`${styles.categoryHeader} animate-fade-in-up`}>
            <h2>Website Development & Engineering</h2>
            <div className={styles.categoryDivider}></div>
            <p className={styles.categoryDescription}>
              Stop bolting security on at the end of the SDLC. Our elite engineering team builds high-performance, scalable web applications and bespoke software solutions with security integrated natively from day one. We bridge the gap between rapid development and uncompromised security.
            </p>
          </div>

          <div className={`${styles.grid} animate-fade-in-up stagger-1`} style={{gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))'}}>
             {/* Service 8 */}
            <Link href="/services/webdev" className={`${styles.card} glass-panel-light`}>
              <TerminalWindow title="next.config.js" code={`headers: [\n  { key: 'X-XSS-Protection', value: '1; mode=block' }\n]`} mini={true} />
              <div className={styles.cardContent}>
                <h3>Secure Development Lifecycle (SDLC)</h3>
                <p>We build Next.js, React, and Node.js applications tailored to your exact business needs. Every line of code is reviewed by our offensive security team, ensuring your application is immune to common web vectors before it even hits production.</p>
                <ul className={styles.featureList}>
                  <li>✓ DevSecOps Pipeline Integration</li>
                  <li>✓ Secure Architecture Design</li>
                  <li>✓ High-Performance Web Platforms</li>
                  <li>✓ Automated SAST/DAST Tooling</li>
                  <li>✓ Threat Modeling at Design Phase</li>
                  <li>✓ Secure Coding Guidelines & Training</li>
                </ul>
              </div>
            </Link>
          </div>

        </div>
      </section>

      {/* The Penetration Testing Process */}
      <section className={styles.processSection}>
        <div className="container">
          <h2 className="text-center animate-fade-in-up">The Redops Pentesting Process</h2>
          <div className={styles.divider}></div>
          <p className="text-center animate-fade-in-up stagger-1" style={{maxWidth: '800px', margin: '0 auto 4rem auto', color: 'var(--text-muted)'}}>
            A rigorous, battle-tested methodology designed to uncover the deepest vulnerabilities before malicious actors do.
          </p>
          
          <div className={`${styles.processGrid} animate-fade-in-up stagger-2`}>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>01</div>
              <h4>Reconnaissance</h4>
              <p>OSINT, DNS enumeration, and digital footprint mapping to identify all exposed assets.</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>02</div>
              <h4>Threat Modeling</h4>
              <p>Analyzing application logic to map out high-value targets and potential attack vectors.</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>03</div>
              <h4>Vulnerability Discovery</h4>
              <p>Automated scanning combined with intense manual probing to identify exploitable flaws.</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>04</div>
              <h4>Exploitation</h4>
              <p>Safely executing exploits to chain vulnerabilities and demonstrate real-world impact.</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>05</div>
              <h4>Reporting & Debrief</h4>
              <p>Delivering actionable intelligence with developer-friendly remediation steps and PoC videos.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
