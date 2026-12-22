import { version as REACT_VERSION } from 'react';
import type { PlaygroundFiles } from '@/types/roadmap';

export const PLAYGROUND_MESSAGE = 'fe-dojo-playground';

export type LogLevel = 'log' | 'info' | 'warn' | 'error';
export type PlaygroundMode = 'vanilla' | 'react';

export interface PlaygroundMessage {
  source: typeof PLAYGROUND_MESSAGE;
  level: LogLevel;
  args: string[];
}

export const getPlaygroundMode = (files: PlaygroundFiles): PlaygroundMode =>
  files.react !== undefined ? 'react' : 'vanilla';

/**
 * iframe 안에서 사용자 코드보다 먼저 실행되는 스크립트
 * 1) console / 런타임 에러를 부모 창으로 전달
 * 2) sandbox(opaque origin)에서는 localStorage 접근이 막히므로 메모리 버전으로 대체
 */
const BRIDGE = `
(function () {
  function fmt(v) {
    if (typeof v === 'string') return v;
    if (v instanceof Error) return v.name + ': ' + v.message;
    if (typeof v === 'function') return v.toString();
    if (v instanceof Element) return v.outerHTML.slice(0, 200);
    try { return JSON.stringify(v, null, 2) ?? String(v); } catch (e) { return String(v); }
  }
  function send(level, args) {
    parent.postMessage({ source: '${PLAYGROUND_MESSAGE}', level: level, args: args.map(fmt) }, '*');
  }
  ['log', 'info', 'warn', 'error'].forEach(function (level) {
    var original = console[level];
    console[level] = function () {
      var args = Array.prototype.slice.call(arguments);
      send(level, args);
      original.apply(console, args);
    };
  });
  addEventListener('error', function (e) { send('error', [e.message + (e.lineno ? ' (line ' + e.lineno + ')' : '')]); });
  addEventListener('unhandledrejection', function (e) {
    var r = e.reason;
    send('error', ['Uncaught (in promise) ' + (r && r.message ? r.message : String(r))]);
  });

  try { window.localStorage.getItem('__probe'); } catch (e) {
    var mem = {};
    var shim = {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; },
      setItem: function (k, v) { mem[k] = String(v); },
      removeItem: function (k) { delete mem[k]; },
      clear: function () { mem = {}; },
      key: function (i) { return Object.keys(mem)[i] ?? null; },
      get length() { return Object.keys(mem).length; }
    };
    Object.defineProperty(window, 'localStorage', { value: shim, configurable: true });
  }
})();
`;

/** 사용자 코드 안의 </script>가 문서를 깨뜨리지 않도록 이스케이프 */
const escapeScript = (code: string) => code.replace(/<\/script/gi, '<\\/script');

/** iframe의 bare import('react' 등)를 앱과 같은 버전의 CDN 모듈로 연결 */
const IMPORT_MAP = JSON.stringify({
  imports: {
    react: `https://esm.sh/react@${REACT_VERSION}`,
    'react/jsx-runtime': `https://esm.sh/react@${REACT_VERSION}/jsx-runtime`,
    'react-dom': `https://esm.sh/react-dom@${REACT_VERSION}?deps=react@${REACT_VERSION}`,
    'react-dom/client': `https://esm.sh/react-dom@${REACT_VERSION}/client?deps=react@${REACT_VERSION}`,
  },
});

const documentShell = ({ head = '', body }: { head?: string; body: string }) => `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>body{margin:16px;font-family:system-ui,-apple-system,'Apple SD Gothic Neo',sans-serif;line-height:1.5}</style>
<script>${BRIDGE}</script>
${head}
</head>
<body>
${body}
</body>
</html>`;

function buildVanillaDoc({ html = '', css = '', js = '' }: PlaygroundFiles) {
  return documentShell({
    head: `<style>${css}</style>`,
    body: `${html}\n<script type="module">${escapeScript(js)}</script>`,
  });
}

/** 컴파일 에러를 콘솔에 보여주는 문서 */
const errorDoc = (message: string) =>
  documentShell({
    body: `<script>console.error(${JSON.stringify(message)});</script>`,
  });

/**
 * React 모드
 * - 부모에서 Sucrase로 JSX/TS → JS 변환 (Sucrase는 이때만 lazy load)
 * - ESM → CommonJS로 변환 후 iframe에서 require 대체 함수로 실행
 *   (sandbox의 opaque origin에서는 blob: 모듈 import가 멈추는 문제가 있어 동적 import를 쓰지 않음)
 * - default export(App)를 #root에 렌더링
 */
async function buildReactDoc({ react = '', css = '' }: PlaygroundFiles) {
  const { transform } = await import('sucrase');

  let code: string;
  try {
    code = transform(react, {
      transforms: ['jsx', 'typescript', 'imports'],
      jsxRuntime: 'automatic',
      production: true,
      disableESTransforms: true,
    }).code;
  } catch (err) {
    return errorDoc(`[컴파일 에러] ${err instanceof Error ? err.message : String(err)}`);
  }

  const runner = `
import * as React from 'react';
import * as JsxRuntime from 'react/jsx-runtime';
import * as ReactDOM from 'react-dom';
import * as ReactDOMClient from 'react-dom/client';

const MODULES = {
  react: React,
  'react/jsx-runtime': JsxRuntime,
  'react-dom': ReactDOM,
  'react-dom/client': ReactDOMClient,
};

function require(name) {
  if (name in MODULES) return MODULES[name];
  throw new Error("'" + name + "' 모듈은 에디터에서 지원하지 않아요. (react, react-dom 만 사용 가능)");
}

try {
  const module = { exports: {} };
  new Function('require', 'module', 'exports', ${JSON.stringify(code)})(require, module, module.exports);
  const App = module.exports.default;
  if (typeof App !== 'function') {
    console.warn('export default 로 App 컴포넌트를 내보내면 화면에 렌더링돼요.');
  } else {
    ReactDOMClient.createRoot(document.getElementById('root'), {
      onUncaughtError: (error) => console.error('[렌더링 에러] ' + (error?.message ?? error)),
    }).render(React.createElement(App));
  }
} catch (err) {
  console.error(err);
}
`;

  return documentShell({
    head: `<script type="importmap">${IMPORT_MAP}</script>\n<style>${css}</style>`,
    body: `<div id="root"></div>\n<script type="module" onerror="console.error('React를 불러오지 못했어요. 네트워크 연결을 확인해 주세요.')">${escapeScript(runner)}</script>`,
  });
}

export async function buildPreviewDoc(files: PlaygroundFiles, mode: PlaygroundMode) {
  return mode === 'react' ? buildReactDoc(files) : buildVanillaDoc(files);
}
