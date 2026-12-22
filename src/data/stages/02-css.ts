import type { Stage } from '@/types/roadmap';

export const stage02: Stage = {
  id: 2,
  slug: 'css',
  title: 'CSS 레이아웃 & 반응형',
  subtitle: 'Flex, Grid, 그리고 모던 반응형 기법',
  emoji: '🎨',
  color: 'var(--stage-2)',
  level: '입문',
  estimatedHours: 10,
  stampLabel: 'CSS',
  lessons: [
    {
      id: 'css-1',
      title: '캐스케이드 · 명시도 · @layer',
      summary: '스타일이 "왜 안 먹는지" 이해하는 핵심 규칙입니다.',
      body: [
        '스타일 충돌 시 브라우저는 출처/중요도 → 레이어 → 명시도 → 선언 순서 순으로 승자를 정합니다. 명시도는 (ID, 클래스/속성/가상클래스, 태그) 3자리로 비교합니다.',
        '@layer를 사용하면 reset → base → components → utilities 처럼 우선순위를 명시적으로 설계할 수 있어, !important 남용 없이 스타일을 관리할 수 있습니다.',
      ],
      keyPoints: ['명시도: ID > 클래스 > 태그', '나중에 선언된 레이어가 이긴다', ':where()는 명시도 0'],
      code: {
        lang: 'css',
        snippet: `@layer reset, base, components, utilities;

@layer components {
  .btn { padding: 12px 20px; }
}
@layer utilities {
  .p-0 { padding: 0; } /* 명시도와 무관하게 components를 이김 */
}`,
      },
    },
    {
      id: 'css-2',
      title: 'Flexbox와 Grid',
      summary: '1차원은 Flex, 2차원은 Grid. 상황에 맞게 고릅니다.',
      body: [
        'Flexbox는 한 방향(행 또는 열)으로 아이템을 배치·정렬할 때 적합합니다. 헤더 메뉴, 버튼 그룹, 카드 내부 정렬에 주로 씁니다.',
        'Grid는 행과 열을 동시에 다루는 2차원 레이아웃입니다. repeat(auto-fill, minmax()) 조합이면 미디어쿼리 없이도 반응형 카드 목록을 만들 수 있습니다. gap은 둘 다 지원합니다.',
      ],
      keyPoints: ['정렬 중심 → Flex', '틀(레이아웃) 중심 → Grid', 'margin 대신 gap'],
      code: {
        lang: 'css',
        snippet: `.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.card-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px;
}`,
      },
    },
    {
      id: 'css-3',
      title: '모바일 퍼스트 & 모던 반응형',
      summary: 'min-width 미디어쿼리, clamp(), 컨테이너 쿼리로 유연하게.',
      body: [
        '모바일 퍼스트는 작은 화면을 기본 스타일로 작성하고 min-width 미디어쿼리로 넓은 화면을 확장합니다. 코드가 단순해지고 모바일 성능에도 유리합니다.',
        'clamp(최소, 선호, 최대)로 폰트·여백을 부드럽게 조절하고, 컨테이너 쿼리(@container)로 "부모의 크기"에 반응하는 재사용 컴포넌트를 만들 수 있습니다.',
      ],
      keyPoints: ['기본 = 모바일, min-width로 확장', 'clamp()로 유동 타이포', '@container로 컴포넌트 단위 반응형'],
      code: {
        lang: 'css',
        snippet: `.title { font-size: clamp(1.5rem, 1rem + 2vw, 3rem); }

.card-wrap { container-type: inline-size; }

.card { display: grid; gap: 12px; }
@container (min-width: 480px) {
  .card { grid-template-columns: 160px 1fr; }
}`,
      },
    },
  ],
  practices: [
    {
      id: 'css-p1',
      title: '반응형 헤더 만들기',
      description: '로고 / 메뉴 / 버튼으로 구성된 헤더를 Flex로 만들고, 768px 미만에서는 메뉴가 가로 스크롤 되도록 처리하세요.',
      difficulty: 1,
      playground: {
        html: `<header class="header">
  <a class="logo" href="#">LOGO</a>
  <nav class="nav">
    <a href="#">홈</a><a href="#">서비스</a><a href="#">포트폴리오</a>
    <a href="#">블로그</a><a href="#">고객센터</a>
  </nav>
  <button class="btn">시작하기</button>
</header>`,
        css: `body { margin: 0; }
.header {
  /* TODO: display flex, align-items, gap */
  padding: 12px 16px;
  border-bottom: 2px solid #222;
}
.nav a { padding: 8px 12px; white-space: nowrap; }

@media (max-width: 767px) {
  .nav { /* TODO: 가로 스크롤 */ }
}`,
      },
    },
    {
      id: 'css-p2',
      title: '미디어쿼리 없는 카드 그리드',
      description: 'Grid의 auto-fill + minmax만으로 화면 폭에 따라 1~4열로 바뀌는 카드 목록을 구현하세요.',
      difficulty: 2,
      playground: {
        html: `<ul class="list">
  <li class="card">카드 1</li><li class="card">카드 2</li>
  <li class="card">카드 3</li><li class="card">카드 4</li>
  <li class="card">카드 5</li><li class="card">카드 6</li>
</ul>`,
        css: `.list {
  display: grid;
  /* TODO: grid-template-columns */
  gap: 24px;
  padding: 0;
  list-style: none;
}
.card {
  padding: 32px 16px;
  background: #eef2ff;
  border: 2px solid #222;
  border-radius: 12px;
}`,
      },
    },
    {
      id: 'css-p3',
      title: '컨테이너 쿼리 카드',
      description: '같은 카드 컴포넌트가 사이드바(좁음)에서는 세로형, 본문(넓음)에서는 가로형으로 보이도록 @container를 적용하세요.',
      difficulty: 3,
      hint: '부모에 container-type: inline-size 를 먼저 지정해야 합니다.',
      playground: {
        html: `<div class="layout">
  <aside class="wrap">
    <article class="card"><div class="thumb"></div><p>사이드바 카드</p></article>
  </aside>
  <main class="wrap">
    <article class="card"><div class="thumb"></div><p>본문 카드</p></article>
  </main>
</div>`,
        css: `.layout { display: grid; grid-template-columns: 160px 1fr; gap: 16px; }
.wrap { /* TODO: container-type */ }

.card { display: grid; gap: 8px; padding: 12px; border: 2px solid #222; border-radius: 12px; }
.thumb { aspect-ratio: 16 / 9; background: #c7d2fe; border-radius: 8px; }

/* TODO: @container (min-width: 300px) { ... 가로형 } */`,
      },
    },
  ],
  quiz: [
    {
      id: 'css-q1',
      question: '다음 중 명시도가 가장 높은 선택자는?',
      options: ['.btn.primary', '#submit', 'button:hover', 'nav ul li button'],
      answer: 1,
      explanation: 'ID 선택자는 (1,0,0)으로, 클래스·태그를 아무리 많이 조합해도 이길 수 없습니다.',
    },
    {
      id: 'css-q2',
      question: '한 방향(가로 또는 세로)으로 요소를 정렬하는 데 가장 적합한 레이아웃은?',
      options: ['Grid', 'Flexbox', 'float', 'table'],
      answer: 1,
      explanation: 'Flexbox는 1차원 레이아웃, Grid는 2차원 레이아웃에 최적화되어 있습니다.',
    },
    {
      id: 'css-q3',
      question: 'grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)) 의 동작은?',
      options: [
        '항상 240px 고정 폭 열을 만든다',
        '최소 240px 열을 가능한 만큼 채우고 남는 공간은 균등 분배한다',
        '240px 열을 1개만 만든다',
        '화면이 240px보다 작을 때만 적용된다',
      ],
      answer: 1,
      explanation: 'minmax(240px, 1fr)로 열의 최소 폭을 보장하고, auto-fill이 들어갈 수 있는 만큼 열을 생성합니다.',
    },
    {
      id: 'css-q4',
      question: '모바일 퍼스트 방식에서 주로 사용하는 미디어쿼리 조건은?',
      options: ['max-width', 'min-width', 'orientation', 'hover'],
      answer: 1,
      explanation: '모바일 스타일을 기본으로 두고 min-width로 큰 화면을 확장합니다.',
    },
    {
      id: 'css-q5',
      question: '뷰포트가 아니라 "부모 요소의 크기"에 따라 스타일을 바꾸는 기능은?',
      options: ['@media', '@container', 'vw 단위', '@supports'],
      answer: 1,
      explanation: '컨테이너 쿼리는 부모 컨테이너의 크기에 반응하므로 재사용 컴포넌트에 적합합니다.',
    },
  ],
};
