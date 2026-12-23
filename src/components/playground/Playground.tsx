import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { html as langHtml } from '@codemirror/lang-html';
import { css as langCss } from '@codemirror/lang-css';
import { javascript as langJs } from '@codemirror/lang-javascript';
import { CODE_STORAGE_PREFIX } from '@/lib/storageKeys';
import type { PlaygroundFiles } from '@/types/roadmap';
import { useTheme } from '@/features/theme/ThemeProvider';
import { Button } from '@/components/ui/Button';
import { cx } from '@/lib/cx';
import {
  buildPreviewDoc,
  getPlaygroundMode,
  PLAYGROUND_MESSAGE,
  type LogLevel,
  type PlaygroundMessage,
  type PlaygroundMode,
} from './buildPreviewDoc';
import styles from './Playground.module.css';

type FileKey = keyof PlaygroundFiles;
type Files = Required<PlaygroundFiles>;

const FILE_TABS: Record<PlaygroundMode, { key: FileKey; label: string }[]> = {
  vanilla: [
    { key: 'html', label: 'HTML' },
    { key: 'css', label: 'CSS' },
    { key: 'js', label: 'JS' },
  ],
  react: [
    { key: 'react', label: 'App.tsx' },
    { key: 'css', label: 'CSS' },
  ],
};

const EXTENSIONS: Record<FileKey, ReturnType<typeof langJs>[]> = {
  html: [langHtml()],
  css: [langCss()],
  js: [langJs()],
  react: [langJs({ jsx: true, typescript: true })],
};

interface LogEntry {
  id: number;
  level: LogLevel;
  text: string;
}

interface PlaygroundProps {
  /** localStorage 저장 키에 사용 (미션 id) */
  id: string;
  initial: PlaygroundFiles;
}

const toFiles = (f: PlaygroundFiles): Files => ({
  html: f.html ?? '',
  css: f.css ?? '',
  js: f.js ?? '',
  react: f.react ?? '',
});

function loadFiles(storageKey: string, initial: PlaygroundFiles): Files {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) return toFiles(JSON.parse(saved) as PlaygroundFiles);
  } catch {
    /* noop */
  }
  return toFiles(initial);
}

/**
 * 실습용 코드 에디터
 * - 바닐라 모드: HTML / CSS / JS 탭
 * - React 모드: App.tsx(JSX + TypeScript) / CSS 탭 → Sucrase 변환 후 React 19로 렌더링
 * - sandbox iframe(allow-scripts, same-origin 없음)에서 실행 → 앱 상태/스토리지 접근 불가
 * - console.log / 에러를 하단 콘솔에 표시, 작성한 코드는 미션별로 자동 저장
 */
export default function Playground({ id, initial }: PlaygroundProps) {
  const storageKey = `${CODE_STORAGE_PREFIX}${id}`;
  const mode = getPlaygroundMode(initial);
  const tabs = FILE_TABS[mode];

  const { theme } = useTheme();
  const [files, setFiles] = useState<Files>(() => loadFiles(storageKey, initial));
  const [tab, setTab] = useState<FileKey>(() => tabs.find((t) => initial[t.key] !== undefined)?.key ?? tabs[0].key);
  const [srcDoc, setSrcDoc] = useState('');
  const [runCount, setRunCount] = useState(0);
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const logId = useRef(0);

  // 자동 저장 (입력이 멈추고 400ms 후)
  useEffect(() => {
    const timer = setTimeout(() => localStorage.setItem(storageKey, JSON.stringify(files)), 400);
    return () => clearTimeout(timer);
  }, [files, storageKey]);

  // iframe 콘솔 메시지 수신 — 내 iframe에서 온 메시지만 처리
  useEffect(() => {
    const onMessage = (e: MessageEvent<PlaygroundMessage>) => {
      if (e.source !== iframeRef.current?.contentWindow) return;
      if (e.data?.source !== PLAYGROUND_MESSAGE) return;
      const entry = { id: logId.current++, level: e.data.level, text: e.data.args.join(' ') };
      setLogs((prev) => [...prev.slice(-199), entry]);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const execute = async (target: Files) => {
    setRunning(true);
    setLogs([]);
    const doc = await buildPreviewDoc(target, mode);
    setSrcDoc(doc);
    setRunCount((n) => n + 1); // 같은 코드라도 iframe을 새로 마운트해 재실행
    setRunning(false);
  };

  // 에디터를 열면 마운트 시점의 코드로 한 번 실행
  useEffect(() => {
    void execute(files);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const run = () => void execute(files);

  const reset = () => {
    if (!window.confirm('작성한 코드를 지우고 처음 상태로 되돌릴까요?')) return;
    const fresh = toFiles(initial);
    setFiles(fresh);
    void execute(fresh);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      run();
    }
  };

  return (
    <div className={styles.playground} onKeyDown={handleKeyDown}>
      <div className={styles.editor}>
        <div className={styles.toolbar}>
          <div className={styles.tabs} role="tablist" aria-label="파일">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                className={cx(styles.tab, tab === t.key && styles.tabActive)}
                onClick={() => setTab(t.key)}
              >
                {t.label}
                {files[t.key].trim() && <span className={styles.tabDot} aria-hidden="true" />}
              </button>
            ))}
            {mode === 'react' && <span className={styles.modeBadge}>⚛️ React 19</span>}
          </div>
          <div className={styles.buttons}>
            <Button size="sm" variant="ghost" onClick={reset}>
              ↺ 초기화
            </Button>
            <Button size="sm" onClick={run} disabled={running} title="⌘/Ctrl + Enter">
              {running ? '변환 중…' : '▶ 실행'}
            </Button>
          </div>
        </div>

        <CodeMirror
          className={styles.cm}
          value={files[tab]}
          height="360px"
          theme={theme}
          extensions={EXTENSIONS[tab]}
          basicSetup={{ tabSize: 2, foldGutter: false }}
          onChange={(value) => setFiles((prev) => ({ ...prev, [tab]: value }))}
          aria-label={`${tabs.find((t) => t.key === tab)?.label} 코드 편집기`}
        />
        <p className={styles.tip}>
          <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>Enter</kbd> 로 실행 · 코드는 자동 저장돼요
          {mode === 'react' && ' · export default 컴포넌트가 화면에 렌더링됩니다 (첫 실행 시 React를 CDN에서 불러와요)'}
        </p>
      </div>

      <div className={styles.output}>
        <div className={styles.previewHead}>
          <span className={styles.previewDots} aria-hidden="true">
            <i /> <i /> <i />
          </span>
          결과 미리보기
        </div>
        <iframe
          key={runCount}
          ref={iframeRef}
          className={styles.preview}
          title="실습 결과 미리보기"
          sandbox="allow-scripts allow-modals allow-forms"
          srcDoc={srcDoc}
        />

        <div className={styles.console} aria-label="콘솔 출력" role="log" aria-live="polite">
          <div className={styles.consoleHead}>
            <span>Console</span>
            <button type="button" className={styles.clear} onClick={() => setLogs([])}>
              지우기
            </button>
          </div>
          {logs.length === 0 ? (
            <p className={styles.empty}>console.log 출력이 여기에 표시됩니다.</p>
          ) : (
            <ul className={styles.logs}>
              {logs.map((log) => (
                <li key={log.id} className={cx(styles.log, styles[log.level])}>
                  {log.text}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
