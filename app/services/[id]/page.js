import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from './page.module.css';
import TerminalWindow from '../../../components/TerminalWindow';

const servicesData = {
  vapt: {
    title: 'Network VAPT',
    subtitle: 'Vulnerability Assessment and Penetration Testing',
    terminalTitle: 'nmap-scan.sh - INTERNAL',
    terminalCode: `// Running internal network scan
nmap -sS -p- -T4 10.0.0.1/24

[*] Discovered open port 445/tcp on 10.0.0.15
[!] SMBv1 enabled. Potential vulnerability.
[+] Exploiting MS17-010...
[*] Meterpreter session 1 opened. System compromised.`,
    description: 'We execute military-grade black-box, gray-box, and white-box penetration tests across your entire external perimeter and internal networks. Our elite team uses advanced adversarial techniques to uncover deeply hidden misconfigurations, unpatched zero-days, and pivot points before the adversaries do.',
    features: ['Active Directory Exploitation', 'Lateral Movement Simulation', 'Cloud Infrastructure Audits', 'Zero-Trust Architecture Review', 'Advanced Persistent Threat (APT) Emulation', 'Wireless & Rogue Device Assessments'],
    process: 'Our VAPT process involves aggressive reconnaissance, custom payload generation tailored to your specific environment, and safe exploitation. We go beyond simple vulnerability scanning to demonstrate real-world impact and logical flaws without disrupting your daily operations.',
  },
  'mobile-pentest': {
    title: 'Mobile Application Security',
    subtitle: 'Deep-dive security assessments for iOS and Android',
    terminalTitle: 'frida-hook.js - ANDROID',
    terminalCode: `// Hooking SSL validation
Java.perform(function() {
  var TrustMgr = Java.use(
    'com.target.ssl.TrustMgr'
  );
  TrustMgr.checkServerTrusted
    .implementation = function() {
      console.log("[*] SSL bypassed");
  }
});

[*] Pinning bypassed
[+] Traffic intercepted: ✓
[!] API keys in memory: FOUND`,
    description: 'Comprehensive dynamic and static analysis (DAST/SAST) of your mobile ecosystem. We reverse-engineer APKs and IPAs to find hardcoded secrets, analyze insecure API communications, and test the resilience of your local storage mechanisms against dedicated attackers.',
    features: ['Binary Reversing & Decompilation', 'API Traffic Interception & Tampering', 'Insecure Data Storage Analysis', 'IPC Mechanism Vulnerabilities', 'Runtime Manipulation & Hooking', 'Biometric Authentication Bypasses'],
    process: 'We meticulously decompile your applications to review source code structure, proxy backend traffic through Burp Suite to identify hidden API flaws, and perform advanced runtime manipulation using specialized frameworks like Frida and Objection.',
  },
  'web-pentest': {
    title: 'Web Application Penetration',
    subtitle: 'Thorough evaluation of web apps and APIs',
    terminalTitle: 'burp-suite-interceptor.txt',
    terminalCode: `POST /api/v1/update_profile HTTP/1.1
Host: target-application.com
Cookie: session_id=abc123xyz
Content-Type: application/json

{"user_id": 1, "role": "admin"}

[*] Insecure Direct Object Reference successful.
[+] Response: 200 OK
[+] Privilege escalated to ADMIN.`,
    description: 'Deep manual testing of complex web applications. We go far beyond automated scanners to chain vulnerabilities like Server-Side Request Forgery (SSRF), Cross-Site Scripting (XSS), and Insecure Direct Object References (IDOR), demonstrating critical business impact and data exfiltration scenarios.',
    features: ['Complex Business Logic Abuse', 'Authentication & Authorization Bypasses', 'Zero-Day Scenario Testing', 'Advanced Injection Attacks (SQLi, NoSQLi)', 'Client-Side Exploitation (DOM XSS)', 'Deep API & GraphQL Security Audits'],
    process: 'Our methodology maps out the entire application attack surface, exhaustively tests state-handling and authentication mechanisms, fuzzes input parameters with bespoke dictionaries, and chains seemingly low-severity bugs to achieve high-impact compromise.',
  },
  'cloud-security': {
    title: 'Cloud Security Assessments',
    subtitle: 'Securing AWS, Azure, and GCP Environments',
    terminalTitle: 'aws-enum.sh',
    terminalCode: `aws s3 ls --profile pentest

[!] Public Bucket Found: company-backups-prd
[*] Dumping sensitive IAM keys...
[+] Successfully assumed role: arn:aws:iam::123:role/Admin`,
    description: 'In-depth architectural reviews and penetration testing across major cloud environments. We identify subtle IAM misconfigurations, exposed storage blobs, and complex container escape vectors to secure your cloud-native infrastructure against modern threat actors.',
    features: ['IAM Privilege Escalation Checks', 'Kubernetes & Docker Security', 'Serverless Function Auditing', 'Cloud Posture Management (CSPM)', 'VPC Network Segmentation Reviews', 'CI/CD Pipeline Security'],
    process: 'We utilize a combination of programmatic cloud APIs and manual configuration reviews. We assess your cloud foundation from the perspective of an external attacker and an insider threat, ensuring defense-in-depth across your entire cloud estate.',
  },
  'red-teaming': {
    title: 'Red Teaming Operations',
    subtitle: 'Full-spectrum Adversarial Simulations',
    terminalTitle: 'c2-beacon.py',
    terminalCode: `import cobaltstrike
import memory_injection

[*] Injecting shellcode into explorer.exe...
[+] Beacon active (PID: 1337)
[*] Establishing persistent HTTPS C2 tunnel
[!] Bypassing local EDR/AV solutions... Success.`,
    description: 'Objective-based, full-spectrum adversarial simulations designed to test your entire organization. We challenge your Blue Team\'s detection and response capabilities by deploying advanced social engineering, physical intrusion tactics, and stealthy, custom-built malware.',
    features: ['Phishing & Spear-Phishing Campaigns', 'Physical Security Bypasses', 'Custom Malware & C2 Development', 'Insider Threat Emulation', 'Blue Team Evasion Tactics', 'Open-Source Intelligence (OSINT)'],
    process: 'Our red team engagements are typically long-term operations simulating a real threat actor. We start with extensive OSINT, move to initial access via social engineering or zero-day exploits, establish persistence, and attempt to achieve predefined objectives without triggering alarms.',
  },
  grc: {
    title: 'GRC & Compliance',
    subtitle: 'Governance, Risk, and Compliance alignment',
    terminalTitle: 'compliance_audit.ts',
    terminalCode: `// Automated Compliance Check
import { checkControls } from 'compliance-core';

await checkControls({
  framework: 'SOC2_Type2',
  resources: ['AWS_S3', 'IAM', 'RDS']
});

[*] Validating 145 security controls...
[+] 144/145 Controls passed.
[!] S3 bucket public access misconfigured.
[*] Generating executive risk report.`,
    description: 'Strategic alignment of your cybersecurity posture with business objectives. We build robust, scalable governance frameworks, translating complex technical risks into boardroom-ready metrics. We bridge the gap between security engineering and executive strategy.',
    features: ['Comprehensive Risk Assessments', 'Security Architecture Review', '3rd-Party Vendor Risk Management', 'GDPR & CCPA Data Privacy Mapping', 'Threat Intelligence Integration', 'Executive Cybersecurity Strategy'],
    process: 'We meticulously audit your existing policies against rigorous industry benchmarks, identify critical compliance gaps, and work hand-in-hand with leadership to build a sustainable, business-aligned risk management framework.',
  },
  iso: {
    title: 'ISO 27001 Implementation',
    subtitle: 'End-to-end guidance for ISMS certification',
    terminalTitle: 'isms-validation.js',
    terminalCode: `// ISMS Continuous Validation Script
const auditStatus = runInternalAudit("ISO_27001");

if (auditStatus.nonConformities > 0) {
  triggerRemediationPipeline();
}

[+] Risk Assessment Matrix: COMPLETED
[+] Access Control Policies: VALIDATED
[*] Incident Response Plan: TESTED
[*] Organization is ready for Stage 2 Audit.`,
    description: 'From zero to full certification. We guide your organization through building an Information Security Management System (ISMS), defining exact scopes, conducting rigorous internal audits, and preparing your team to flawlessly defend against the final Stage 2 certification.',
    features: ['Comprehensive Gap Analysis', 'Bespoke ISMS Policy Creation', 'External Audit Defense Strategy', 'Asset Management & Risk Treatment', 'Continuous Compliance Monitoring', 'Employee Security Awareness Training'],
    process: 'Our experts lead you through Phase 1 scoping, establish all mandatory documentation, assist in implementing critical technical controls, and act as your virtual CISO to ensure you pass your external audits with flying colors.',
  },
  webdev: {
    title: 'Secure Development Lifecycle (SDLC)',
    subtitle: 'Building highly performant, secure web applications',
    terminalTitle: 'next.config.mjs',
    terminalCode: `// Secure Next.js Configuration
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: "default-src 'self'; script-src 'self'"
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block'
  }
];

[+] SecureHeaders injected into build pipeline.
[+] Automated SAST complete: 0 High Vulnerabilities.
[+] Application compiled securely.`,
    description: 'Stop bolting security on at the end of the SDLC. Our elite engineering team builds high-performance Next.js, React, and Node.js applications tailored to your exact business needs with security integrated natively from day one.',
    features: ['DevSecOps Pipeline Integration', 'Secure Architecture Design', 'High-Performance Web Platforms', 'Automated SAST/DAST Tooling', 'Threat Modeling at Design Phase', 'Secure Coding Guidelines & Training'],
    process: 'We utilize a strict, secure Software Development Life Cycle. This includes thorough threat modeling during the design phase, integrated SAST checks during coding, dynamic DAST assessments during testing, and continuous monitoring post-deployment.',
  }
};

export default async function ServiceDetail({ params }) {
  const resolvedParams = await params;
  const service = servicesData[resolvedParams.id];

  if (!service) {
    notFound();
  }

  return (
    <div className="animate-fade-in-up">
      <header className={styles.header}>
        <div className={`container ${styles.headerContainer}`}>
          <h1 className="stagger-1">{service.title}</h1>
          <p className="stagger-2">{service.subtitle}</p>
        </div>
      </header>

      <section className={styles.contentSection}>
        <div className="container">
          <div className={styles.contentGrid}>
            
            <div className={`${styles.terminalWrapper} animate-fade-in-up stagger-1`}>
              <TerminalWindow title={service.terminalTitle} code={service.terminalCode} />
            </div>

            <div className={`${styles.detailsWrapper} animate-fade-in-up stagger-2`}>
              <h2>Overview</h2>
              <p>{service.description}</p>
              
              <h2 style={{marginTop: '2rem'}}>The Approach</h2>
              <p>{service.process}</p>

              <h2 style={{marginTop: '2rem'}}>Key Deliverables</h2>
              <ul className={styles.featureList}>
                {service.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className={styles.check}>✓</span> {feature}
                  </li>
                ))}
              </ul>

              <div className={styles.ctaWrapper}>
                <Link href="/contact" className="btn btn-primary">
                  Get a Quote for {service.title}
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
