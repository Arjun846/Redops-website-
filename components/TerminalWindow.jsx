import styles from './TerminalWindow.module.css';

export default function TerminalWindow({ title, code, mini = false }) {
  // Simple syntax highlighting replacer for the code
  const highlightCode = (text) => {
    let html = text.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    html = html.replace(/\b(var|let|const|function|if|else|return|import|from|export|default|await|async)\b/g, '<span class="keyword">$1</span>');
    html = html.replace(/(\/\/.*)/g, '<span class="comment">$1</span>');
    html = html.replace(/("[^"]*"|'[^']*'|`[^`]*`)/g, '<span class="string">$1</span>');
    html = html.replace(/(\[\*\])/g, '<span class="blue">[*]</span>');
    html = html.replace(/(\[\+\])/g, '<span class="green">[+]</span>');
    html = html.replace(/(\[\!\])/g, '<span class="yellow">[!]</span>');
    return { __html: html };
  };

  return (
    <div className={styles.terminalContainer} style={{ minHeight: mini ? '250px' : '450px' }}>
      <div className={styles.terminalHeader} style={{ padding: mini ? '6px 10px' : '10px 15px' }}>
        <div className={styles.macButtons}>
          <div className={styles.macBtnClose}></div>
          <div className={styles.macBtnMinimize}></div>
          <div className={styles.macBtnMaximize}></div>
        </div>
        <div className={styles.terminalTitle} style={{ fontSize: mini ? '0.7rem' : '0.85rem' }}>{title}</div>
      </div>
      <div className={styles.terminalBody} style={{ padding: mini ? '15px' : '20px' }}>
        <pre className={styles.preCode} style={{ fontSize: mini ? '0.75rem' : '0.9rem' }}>
          <code dangerouslySetInnerHTML={highlightCode(code)}></code>
        </pre>
      </div>
    </div>
  );
}


