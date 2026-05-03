import styles from './page.module.css';
import TerminalWindow from '../../components/TerminalWindow';
import Link from 'next/link';

export default function Blogs() {
  const blogs = [
    {
      id: 'zero-day-ios',
      title: 'Chaining iOS Zero-Days: From WebKit to Kernel',
      date: 'October 14, 2024',
      excerpt: 'A deep technical dive into how our research team chained three separate vulnerabilities to achieve remote code execution on fully patched iOS devices.',
      terminalTitle: 'ios-exploit.c',
      terminalCode: `// Bypassing PAC\nuint64_t fake_pac_signature(uint64_t ptr) {\n  return (ptr & ~0xFFFFFF0000000000) | 0x1B;\n}\n\n[*] Kernel panics avoided.\n[+] Root shell popped.`
    },
    {
      id: 'ad-lateral-movement',
      title: 'Silent Lateral Movement in Modern Active Directory',
      date: 'September 28, 2024',
      excerpt: 'Exploring novel techniques to pivot through complex Active Directory environments without triggering modern EDR and SIEM solutions.',
      terminalTitle: 'ad-pivot.ps1',
      terminalCode: `Import-Module PowerView\n\nGet-DomainUser -SPN | Select-Object samaccountname\n\n[*] Kerberoasting successful.\n[!] OverPass-the-Hash executed.`
    },
    {
      id: 'graphql-idor',
      title: 'Automating Mass IDOR Discovery in GraphQL APIs',
      date: 'August 02, 2024',
      excerpt: 'GraphQL endpoints often lack object-level authorization. Here is how we built a custom fuzzer to identify critical IDORs at scale.',
      terminalTitle: 'gql-fuzzer.py',
      terminalCode: `query GetUser($id: ID!) {\n  user(id: $id) {\n    ssn\n    balance\n  }\n}\n\n[+] Fuzzing ID 1-1000...\n[!] 845 records leaked.`
    }
  ];

  return (
    <div className="animate-fade-in-up">
      <div className="container" style={{paddingTop: '6rem', paddingBottom: '3rem'}}>
        <h1 className="stagger-1">Redops Intelligence</h1>
        <p className="stagger-2" style={{marginTop: '1rem', fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '800px'}}>
          Deep dives into zero-days, exploit development, and advanced defense strategies from the Redops research team.
        </p>
      </div>

      <section className={styles.section} style={{padding: '4rem 0', backgroundColor: 'var(--bg-light)'}}>
        <div className="container">
          <div className={styles.grid}>
            {blogs.map((blog, index) => (
              <Link href={`#`} key={blog.id} className={`${styles.blogCard} stagger-${(index % 3) + 1}`}>
                <div className={styles.terminalWrapper}>
                   <TerminalWindow title={blog.terminalTitle} code={blog.terminalCode} mini={true} />
                </div>
                <div className={styles.blogContent}>
                  <p className={styles.blogDate}>{blog.date}</p>
                  <h3>{blog.title}</h3>
                  <p>{blog.excerpt}</p>
                  <span className={styles.readMore}>Read Article →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
