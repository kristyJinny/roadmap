import type { Stage } from '@/types/roadmap';

export const stage07: Stage = {
  id: 7,
  slug: 'production',
  title: '실무 마스터',
  subtitle: '성능 · 접근성 · 테스트 · 배포',
  emoji: '🚀',
  color: 'var(--stage-7)',
  level: '고급',
  estimatedHours: 20,
  stampLabel: 'MASTER',
  lessons: [
    {
      id: 'prod-1',
      title: '렌더링 성능 최적화',
      summary: 'React Compiler, 코드 스플리팅, Core Web Vitals.',
      body: [
        'React Compiler는 빌드 시점에 컴포넌트와 값을 자동으로 메모이제이션합니다. 수동 useMemo/useCallback/memo는 측정 후 꼭 필요한 곳에만 사용합니다.',
        'React.lazy와 Suspense로 라우트 단위 코드 스플리팅을 하면 초기 번들이 작아집니다. 성과는 LCP(로딩), INP(상호작용 응답성), CLS(레이아웃 이동) 지표로 측정합니다.',
      ],
      keyPoints: ['측정 먼저, 최적화는 나중', 'lazy + Suspense', 'LCP · INP · CLS'],
      code: {
        lang: 'tsx',
        snippet: `import { lazy, Suspense } from 'react';

const StyleGuide = lazy(() => import('./pages/StyleGuidePage'));

<Suspense fallback={<Spinner />}>
  <StyleGuide />
</Suspense>`,
      },
    },
    {
      id: 'prod-2',
      title: '웹 접근성 (a11y)',
      summary: 'WCAG 기준과 시맨틱 우선, ARIA는 보완.',
      body: [
        '"ARIA를 쓰지 않는 것이 첫 번째 규칙"입니다. 네이티브 button, a, input이 이미 키보드·스크린리더 지원을 제공합니다. div onClick은 피합니다.',
        '텍스트 대비 4.5:1, 키보드만으로 모든 기능 사용, 포커스 표시, 아이콘 버튼의 aria-label, 동적 메시지의 aria-live 등을 체크리스트로 관리합니다.',
      ],
      keyPoints: ['네이티브 요소 우선', '대비 4.5:1 이상', 'focus-visible 스타일 유지', '아이콘 버튼엔 aria-label'],
      code: {
        lang: 'tsx',
        snippet: `<button type="button" aria-label="메뉴 열기" aria-expanded={open}>
  <MenuIcon aria-hidden="true" />
</button>

<p role="status" aria-live="polite">{message}</p>`,
      },
    },
    {
      id: 'prod-3',
      title: '테스트와 배포',
      summary: 'Vitest + Testing Library, 그리고 CI/CD.',
      body: [
        'Testing Library는 "사용자가 보는 방식"으로 테스트합니다. getByRole 쿼리를 우선 사용하면 접근성까지 함께 검증됩니다.',
        'GitHub Actions 같은 CI에서 타입체크 → 린트 → 테스트 → 빌드를 자동화하고, Vercel/Netlify/Cloudflare Pages 등으로 PR마다 프리뷰를 배포합니다.',
      ],
      keyPoints: ['getByRole 우선', 'userEvent로 실제 상호작용', 'PR 프리뷰 배포'],
      code: {
        lang: 'tsx',
        snippet: `import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

test('버튼 클릭 시 카운트 증가', async () => {
  render(<Counter />);
  await userEvent.click(screen.getByRole('button', { name: '0' }));
  expect(screen.getByRole('button', { name: '1' })).toBeInTheDocument();
});`,
      },
    },
  ],
  practices: [
    {
      id: 'prod-p1',
      title: 'Lighthouse 리포트 개선',
      description: '지금까지 만든 프로젝트를 Lighthouse로 측정하고 Performance · Accessibility 점수를 각각 90점 이상으로 개선하세요.',
      difficulty: 2,
    },
    {
      id: 'prod-p2',
      title: '컴포넌트 테스트 작성',
      description: 'Vitest + Testing Library로 Button, Todo 추가/삭제 시나리오 테스트를 3개 이상 작성하세요.',
      difficulty: 2,
      starterCode: { lang: 'bash', snippet: 'npm i -D vitest @testing-library/react @testing-library/user-event jsdom' },
    },
    {
      id: 'prod-p3',
      title: 'CI/CD 파이프라인',
      description: 'GitHub Actions로 PR마다 typecheck·test·build를 실행하고, 메인 브랜치 머지 시 자동 배포되도록 구성하세요.',
      difficulty: 3,
    },
  ],
  quiz: [
    {
      id: 'prod-q1',
      question: '라우트 단위 코드 스플리팅에 사용하는 React API 조합은?',
      options: ['useMemo + useCallback', 'React.lazy + Suspense', 'useEffect + fetch', 'memo + forwardRef'],
      answer: 1,
      explanation: 'lazy(() => import(...))로 컴포넌트를 분리하고 Suspense로 로딩 UI를 보여줍니다.',
    },
    {
      id: 'prod-q2',
      question: 'Core Web Vitals 중 "상호작용 응답성"을 측정하는 지표는?',
      options: ['LCP', 'CLS', 'INP', 'TTFB'],
      answer: 2,
      explanation: 'INP(Interaction to Next Paint)는 2024년 FID를 대체한 상호작용 응답성 지표입니다.',
    },
    {
      id: 'prod-q3',
      question: 'Testing Library에서 가장 우선 권장되는 쿼리는?',
      options: ['getByTestId', 'getByRole', 'querySelector', 'getByClassName'],
      answer: 1,
      explanation: 'getByRole은 사용자와 보조기기가 요소를 인식하는 방식과 같아 접근성까지 검증됩니다.',
    },
    {
      id: 'prod-q4',
      question: '텍스트 없이 아이콘만 있는 버튼의 접근성을 위해 필요한 것은?',
      options: ['title 속성만 추가', 'aria-label로 이름 제공', 'tabindex="-1"', 'role="img"'],
      answer: 1,
      explanation: '스크린리더가 읽을 수 있는 접근 가능한 이름을 aria-label로 제공해야 합니다.',
    },
    {
      id: 'prod-q5',
      question: 'React Compiler의 주요 역할은?',
      options: [
        'TypeScript를 JavaScript로 변환',
        '컴포넌트와 값을 자동으로 메모이제이션',
        'CSS를 최적화',
        '서버 사이드 렌더링',
      ],
      answer: 1,
      explanation: 'React Compiler는 빌드 시 자동 메모이제이션을 적용해 수동 useMemo/useCallback 필요성을 줄입니다.',
    },
  ],
};
