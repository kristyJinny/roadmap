import type { Stage } from '@/types/roadmap';

export const stage01: Stage = {
  id: 1,
  slug: 'html',
  title: 'HTML 시맨틱 마크업',
  subtitle: '의미 있는 구조가 모든 것의 시작',
  emoji: '🧱',
  color: 'var(--stage-1)',
  level: '입문',
  estimatedHours: 6,
  stampLabel: 'HTML',
  lessons: [
    {
      id: 'html-1',
      title: '문서 구조와 시맨틱 태그',
      summary: 'div 대신 의미를 가진 태그로 페이지의 뼈대를 표현합니다.',
      body: [
        '시맨틱 태그는 "어떻게 보이는가"가 아니라 "무엇인가"를 설명합니다. header, nav, main, article, section, aside, footer를 사용하면 브라우저·스크린리더·검색엔진이 문서 구조를 이해할 수 있습니다.',
        'main은 문서의 핵심 콘텐츠로 한 페이지에 하나만 노출합니다. article은 그 자체로 독립 배포가 가능한 콘텐츠(블로그 글, 카드 뉴스), section은 제목을 가진 주제 묶음입니다.',
      ],
      keyPoints: [
        'main은 페이지당 하나만',
        'section에는 보통 heading(h2~h6)이 함께 온다',
        '스타일 목적의 래퍼만 div를 사용',
      ],
      code: {
        lang: 'html',
        snippet: `<body>
  <header>
    <nav aria-label="주요 메뉴">...</nav>
  </header>
  <main>
    <article>
      <h1>글 제목</h1>
      <section>
        <h2>소제목</h2>
        <p>본문...</p>
      </section>
    </article>
    <aside>관련 글</aside>
  </main>
  <footer>© 2026</footer>
</body>`,
      },
    },
    {
      id: 'html-2',
      title: '폼과 접근 가능한 입력',
      summary: 'label, fieldset, 올바른 input type으로 누구나 쓸 수 있는 폼을 만듭니다.',
      body: [
        'label의 for 속성과 input의 id를 일치시키면 라벨 클릭 시 입력창에 포커스가 가고, 스크린리더가 입력 목적을 읽어줍니다. placeholder는 label을 대체하지 못합니다.',
        'type="email", "tel", "number" 같은 올바른 타입은 모바일 키패드를 바꿔주고 기본 유효성 검사를 제공합니다. 관련 항목은 fieldset과 legend로 그룹화합니다.',
      ],
      keyPoints: [
        'label for ↔ input id 연결',
        'placeholder ≠ label',
        'autocomplete 속성으로 입력 편의 향상',
      ],
      code: {
        lang: 'html',
        snippet: `<form>
  <label for="email">이메일</label>
  <input id="email" type="email" autocomplete="email" required />

  <fieldset>
    <legend>알림 수신</legend>
    <label><input type="checkbox" name="noti" value="sms" /> SMS</label>
    <label><input type="checkbox" name="noti" value="mail" /> 메일</label>
  </fieldset>

  <button type="submit">가입하기</button>
</form>`,
      },
    },
    {
      id: 'html-3',
      title: 'head, 메타 태그와 SEO 기초',
      summary: '보이지 않는 head 영역이 검색 노출과 공유 미리보기를 결정합니다.',
      body: [
        'viewport 메타 태그가 없으면 모바일에서 데스크톱 화면을 축소해서 보여줍니다. 반응형의 출발점입니다.',
        'title과 description은 검색 결과에, Open Graph(og:) 태그는 메신저·SNS 공유 카드에 사용됩니다. heading은 h1부터 순서대로, 단계를 건너뛰지 않도록 구성합니다.',
      ],
      keyPoints: ['viewport 메타는 필수', 'title / description / og 태그', 'heading 레벨 건너뛰지 않기'],
      code: {
        lang: 'html',
        snippet: `<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>FE 도장깨기</title>
  <meta name="description" content="7단계로 배우는 프론트엔드" />
  <meta property="og:title" content="FE 도장깨기" />
  <meta property="og:image" content="/og.png" />
</head>`,
      },
    },
  ],
  practices: [
    {
      id: 'html-p1',
      title: '블로그 상세 페이지 마크업',
      description: 'div 없이(또는 최소화) header / nav / main / article / aside / footer 로 블로그 상세 페이지의 구조를 작성하세요.',
      difficulty: 1,
      hint: '브라우저 확장 "HeadingsMap"으로 heading 구조를 확인해 보세요.',
      playground: {
        html: `<!-- div 대신 시맨틱 태그로 바꿔보세요 -->
<div class="header">
  <div class="logo">My Blog</div>
  <div class="menu">홈 · 글목록 · 소개</div>
</div>

<div class="content">
  <div class="post">
    <div class="title">시맨틱 마크업이 중요한 이유</div>
    <div class="text">검색엔진과 스크린리더가 구조를 이해할 수 있어요.</div>
  </div>
  <div class="related">관련 글</div>
</div>

<div class="footer">© 2026</div>`,
        css: `body { max-width: 640px; }
header, nav, main, article, aside, footer {
  outline: 2px dashed tomato;
  padding: 8px;
  margin: 8px 0;
}`,
      },
    },
    {
      id: 'html-p2',
      title: '접근 가능한 회원가입 폼',
      description: '이름, 이메일, 비밀번호, 약관 동의(체크박스 그룹)가 있는 폼을 만드세요. 모든 입력에 label을 연결하고 올바른 type과 autocomplete를 지정합니다.',
      difficulty: 2,
      hint: '키보드 Tab 만으로 끝까지 가입이 가능해야 합니다.',
      playground: {
        html: `<form id="signup">
  <!-- TODO: label 연결, type, autocomplete 지정 -->
  <input placeholder="이름" />
  <input placeholder="이메일" />
  <input placeholder="비밀번호" />

  <!-- TODO: fieldset + legend로 약관 동의 그룹 -->

  <button>가입하기</button>
</form>`,
        css: `form { display: grid; gap: 12px; max-width: 320px; }
label { font-weight: 600; font-size: 14px; }
input { padding: 8px; }`,
        js: `document.querySelector('#signup').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  console.log('제출 데이터', data);
});`,
      },
    },
    {
      id: 'html-p3',
      title: '공유 미리보기 만들기',
      description: '작성한 페이지에 title, description, og:title, og:description, og:image를 추가하고 공유 디버거로 미리보기를 확인하세요.',
      difficulty: 1,
    },
  ],
  quiz: [
    {
      id: 'html-q1',
      question: '페이지의 핵심 콘텐츠를 감싸며, 문서당 하나만 노출해야 하는 태그는?',
      options: ['<section>', '<main>', '<article>', '<div>'],
      answer: 1,
      explanation: 'main은 문서의 주요 콘텐츠 영역으로, 보이는 main은 페이지에 하나만 있어야 합니다.',
    },
    {
      id: 'html-q2',
      question: 'input과 label을 올바르게 연결하는 방법은?',
      options: [
        'input에 placeholder를 넣는다',
        'label의 for 값과 input의 id 값을 일치시킨다',
        'input에 title 속성을 넣는다',
        'span으로 텍스트와 input을 함께 감싼다',
      ],
      answer: 1,
      explanation: 'for ↔ id 연결(또는 label로 input을 감싸기)이 표준 방법입니다. placeholder는 입력 시 사라져 라벨을 대체할 수 없습니다.',
    },
    {
      id: 'html-q3',
      question: '블로그 글, 뉴스 기사처럼 독립적으로 배포·재사용 가능한 콘텐츠에 적합한 태그는?',
      options: ['<article>', '<aside>', '<section>', '<nav>'],
      answer: 0,
      explanation: 'article은 그 자체로 완결된, 독립적으로 배포 가능한 콘텐츠를 나타냅니다.',
    },
    {
      id: 'html-q4',
      question: 'img의 alt 속성에 대한 설명으로 옳은 것은?',
      options: [
        '모든 이미지에 "이미지"라고 적는다',
        '장식용 이미지는 alt=""로 비워둔다',
        'SEO용이라 생략해도 접근성에는 영향이 없다',
        'title 속성으로 대체할 수 있다',
      ],
      answer: 1,
      explanation: '의미 없는 장식 이미지는 alt=""로 두면 스크린리더가 건너뜁니다. alt 속성 자체를 생략하면 파일명을 읽을 수 있습니다.',
    },
    {
      id: 'html-q5',
      question: '모바일 반응형을 위해 head에 반드시 필요한 메타 태그는?',
      options: ['charset', 'viewport', 'description', 'robots'],
      answer: 1,
      explanation: 'viewport 메타가 없으면 모바일 브라우저는 약 980px 기준으로 렌더링 후 축소해서 보여줍니다.',
    },
  ],
};
