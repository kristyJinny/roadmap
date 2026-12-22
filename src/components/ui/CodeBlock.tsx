import { useState } from 'react';
import type { CodeSample } from '@/types/roadmap';
import styles from './CodeBlock.module.css';

export function CodeBlock({ lang, snippet }: CodeSample) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <figure className={styles.block}>
      <figcaption className={styles.head}>
        <span className={styles.dots} aria-hidden="true">
          <i /> <i /> <i />
        </span>
        <span className={styles.lang}>{lang}</span>
        <button type="button" className={styles.copy} onClick={handleCopy}>
          {copied ? '복사됨 ✓' : '복사'}
        </button>
      </figcaption>
      <pre className={styles.pre}>
        <code>{snippet}</code>
      </pre>
    </figure>
  );
}
