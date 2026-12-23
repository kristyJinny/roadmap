import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { stages } from './src/data/stages';

const SITE_URL = 'https://kristyjinny.github.io/roadmap/';

/** 하위 페이지별 링크 미리보기 정보. App.tsx에 라우트를 추가하면 여기에도 추가 */
const sharePages = [
  ...stages.map((stage) => ({
    path: `stage/${stage.id}`,
    title: `STAGE ${stage.id} ${stage.title} · FE 도장깨기`,
    description: stage.subtitle,
  })),
  {
    path: 'stamps',
    title: '도장 수첩 · FE 도장깨기',
    description: '스테이지를 클리어하고 모은 도장을 확인하세요',
  },
  {
    path: 'styleguide',
    title: '스타일 가이드 · FE 도장깨기',
    description: 'FE 도장깨기의 디자인 토큰과 UI 컴포넌트',
  },
];

const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function setMeta(html: string, key: string, value: string) {
  const pattern = new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*(")`);
  if (!pattern.test(html)) throw new Error(`index.html에 ${key} 메타 태그가 없습니다`);
  return html.replace(pattern, (_, before, after) => before + escapeAttr(value) + after);
}

/**
 * GitHub Pages는 실제 파일이 없는 주소에 404로 응답해 링크 미리보기가 뜨지 않으므로,
 * stage/1.html처럼 페이지별 HTML을 만든다. (/stage/1 → stage/1.html)
 */
function sharePagesPlugin(): Plugin {
  return {
    name: 'share-pages',
    apply: 'build',
    async writeBundle({ dir }) {
      if (!dir) return;
      const template = await readFile(join(dir, 'index.html'), 'utf8');
      for (const { path, title, description } of sharePages) {
        let html = setMeta(template, 'og:title', title);
        html = setMeta(html, 'og:description', description);
        html = setMeta(html, 'description', description);
        html = setMeta(html, 'og:url', SITE_URL + path);
        const file = join(dir, `${path}.html`);
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, html);
      }
    },
  };
}

export default defineConfig({
  base: '/roadmap/',
  plugins: [react(), sharePagesPlugin()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    // 코드 에디터(CodeMirror) 청크는 lazy load되므로 기준 상향
    chunkSizeWarningLimit: 700,
  },
  css: {
    modules: { localsConvention: 'camelCaseOnly' },
  },
});
