import type { Stage } from '@/types/roadmap';

export const stage05: Stage = {
  id: 5,
  slug: 'react-basic',
  title: 'React 기초',
  subtitle: '컴포넌트로 생각하기',
  emoji: '⚛️',
  color: 'var(--stage-5)',
  level: '중급',
  estimatedHours: 16,
  stampLabel: 'REACT',
  lessons: [
    {
      id: 'react-1',
      title: '컴포넌트 · JSX · props',
      summary: 'UI를 재사용 가능한 함수 단위로 쪼갭니다.',
      body: [
        'React 컴포넌트는 JSX를 반환하는 함수입니다. 이름은 대문자로 시작하고, JSX에서는 class 대신 className, for 대신 htmlFor를 사용합니다.',
        'props는 부모가 자식에게 전달하는 읽기 전용 값입니다. 퍼블리셔 관점에서는 "디자인 시스템의 variant"를 props로 설계한다고 생각하면 쉽습니다.',
      ],
      keyPoints: ['컴포넌트 이름은 PascalCase', 'props는 읽기 전용', 'children으로 내용 주입'],
      code: {
        lang: 'tsx',
        snippet: `function Button({ variant = 'primary', children }) {
  return (
    <button className={'btn btn--' + variant}>
      {children}
    </button>
  );
}

<Button variant="ghost">취소</Button>`,
      },
    },
    {
      id: 'react-2',
      title: 'state와 이벤트',
      summary: '변하는 값은 state로, 바꿀 때는 새 값으로 교체합니다.',
      body: [
        'useState가 반환하는 setter를 호출하면 React가 컴포넌트를 다시 렌더링합니다. state는 렌더링 시점의 "스냅샷"이라 같은 핸들러에서 setCount(count + 1)을 여러 번 호출해도 1만 증가합니다.',
        '이전 값 기반 업데이트는 setCount((c) => c + 1) 처럼 함수형으로 작성합니다. 객체/배열 state는 직접 수정하지 말고 새 객체를 만들어 교체합니다.',
      ],
      keyPoints: ['state 직접 변경 금지', '이전 값 기반 → 함수형 업데이트', '최소한의 state만, 나머지는 계산'],
      code: {
        lang: 'tsx',
        snippet: `function Counter() {
  const [count, setCount] = useState(0);

  const addThree = () => {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1); // 3 증가
  };

  return <button onClick={addThree}>{count}</button>;
}`,
      },
    },
    {
      id: 'react-3',
      title: '리스트 · key · 조건부 렌더링',
      summary: '배열을 map으로 렌더링하고, 안정적인 key를 부여합니다.',
      body: [
        'map으로 리스트를 렌더링할 때 각 항목에는 형제 사이에서 고유하고 변하지 않는 key가 필요합니다. 인덱스를 key로 쓰면 순서 변경 시 상태가 꼬일 수 있습니다.',
        '조건부 렌더링은 삼항 연산자나 && 를 씁니다. 단, {count && <Badge />} 에서 count가 0이면 화면에 0이 출력되니 {count > 0 && ...} 처럼 불리언으로 만듭니다.',
      ],
      keyPoints: ['key는 데이터의 고유 id', 'index key는 정렬/삭제 시 위험', '&& 앞은 불리언으로'],
      code: {
        lang: 'tsx',
        snippet: `function TodoList({ todos }) {
  if (todos.length === 0) return <p>할 일이 없어요 🎉</p>;

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          {todo.done ? '✅' : '⬜'} {todo.title}
        </li>
      ))}
    </ul>
  );
}`,
      },
    },
  ],
  practices: [
    {
      id: 'react-p1',
      title: 'Vite로 프로젝트 시작',
      description: 'npm create vite@latest 로 React + TypeScript 프로젝트를 만들고, 기존 HTML/CSS 시안을 Header / Card / Footer 컴포넌트로 분리하세요.',
      difficulty: 1,
      starterCode: { lang: 'bash', snippet: 'npm create vite@latest my-app -- --template react-ts' },
      hint: '로컬 설치 전에, 아래 에디터에서 먼저 컴포넌트 분리를 연습해 보세요.',
      playground: {
        react: `// 하나로 뭉쳐 있는 마크업을 Header / Card / Footer 컴포넌트로 분리해 보세요
// Card는 title, desc를 props로 받도록!

export default function App() {
  return (
    <div className="page">
      <header className="header">
        <strong>FE 도장깨기</strong>
        <nav>로드맵 · 도장 수첩</nav>
      </header>

      <main className="cards">
        <article className="card">
          <h2>HTML</h2>
          <p>시맨틱 마크업</p>
        </article>
        <article className="card">
          <h2>CSS</h2>
          <p>레이아웃 & 반응형</p>
        </article>
        <article className="card">
          <h2>JS</h2>
          <p>모던 자바스크립트</p>
        </article>
      </main>

      <footer className="footer">© 2026</footer>
    </div>
  );
}`,
        css: `.header { display: flex; justify-content: space-between; padding-bottom: 12px; border-bottom: 2px solid #222; }
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; margin-block: 16px; }
.card { padding: 12px; border: 2px solid #222; border-radius: 12px; }
.card h2 { margin: 0 0 4px; font-size: 18px; }
.footer { color: #888; font-size: 13px; }`,
      },
    },
    {
      id: 'react-p2',
      title: 'Button 컴포넌트 설계',
      description: 'variant(primary/secondary/ghost), size(sm/md/lg), disabled를 props로 받는 Button 컴포넌트를 만드세요.',
      difficulty: 2,
      playground: {
        react: `import type { ReactNode } from 'react';

type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  children: ReactNode;
};

function Button({ variant = 'primary', size = 'md', disabled, children }: ButtonProps) {
  // TODO: variant, size에 맞는 className 적용 (CSS 탭에 클래스가 준비돼 있어요)
  return <button disabled={disabled}>{children}</button>;
}

export default function App() {
  return (
    <div className="row">
      <Button>Primary</Button>
      <Button variant="secondary" size="lg">Secondary</Button>
      <Button variant="ghost" size="sm">Ghost</Button>
      <Button disabled>Disabled</Button>
    </div>
  );
}`,
        css: `.row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.btn { border: 2px solid #222; border-radius: 8px; font-weight: 700; cursor: pointer; }
.btn:disabled { opacity: .4; cursor: not-allowed; }
.btn--primary { background: #5b5bd6; color: #fff; }
.btn--secondary { background: #fff; }
.btn--ghost { background: transparent; border-color: transparent; }
.btn--sm { padding: 4px 10px; font-size: 13px; }
.btn--md { padding: 8px 16px; font-size: 15px; }
.btn--lg { padding: 12px 22px; font-size: 17px; }`,
      },
    },
    {
      id: 'react-p3',
      title: 'Todo 앱',
      description: '추가 / 완료 토글 / 삭제 / 필터(전체·진행·완료)가 되는 Todo 앱을 만드세요. state는 todos와 filter 두 개만 사용합니다.',
      difficulty: 2,
      hint: '필터링된 목록은 state가 아니라 렌더링 중에 계산하세요.',
      playground: {
        react: `import { useState } from 'react';

type Todo = { id: number; title: string; done: boolean };
type Filter = 'all' | 'active' | 'done';

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: '전체' },
  { key: 'active', label: '진행' },
  { key: 'done', label: '완료' },
];

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: 'React 기초 복습', done: false },
  ]);
  const [filter, setFilter] = useState<Filter>('all');

  // TODO: filter에 맞게 렌더링 중에 계산
  const visible = todos;

  // React 19: form action에 함수를 바로 전달
  function addTodo(formData: FormData) {
    const title = String(formData.get('title') ?? '').trim();
    if (!title) return;
    setTodos([...todos, { id: Date.now(), title, done: false }]);
  }

  // TODO: toggleTodo(id), deleteTodo(id)

  return (
    <>
      <form action={addTodo} className="add">
        <input name="title" placeholder="할 일 입력" />
        <button>추가</button>
      </form>

      <div className="filters">
        {FILTERS.map((f) => (
          <button key={f.key} aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
            {f.label}
          </button>
        ))}
      </div>

      <ul>
        {visible.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </>
  );
}`,
        css: `.add { display: flex; gap: 8px; }
.add input { flex: 1; padding: 8px; }
.filters { display: flex; gap: 4px; margin: 12px 0; }
.filters button[aria-pressed="true"] { background: #222; color: #fff; }
ul { padding-left: 20px; }`,
      },
    },
  ],
  quiz: [
    {
      id: 'react-q1',
      question: 'props에 대한 설명으로 옳은 것은?',
      options: [
        '자식이 자유롭게 수정할 수 있다',
        '부모가 자식에게 전달하는 읽기 전용 값이다',
        '전역 상태 저장소다',
        '클래스 컴포넌트에서만 사용한다',
      ],
      answer: 1,
      explanation: 'props는 읽기 전용입니다. 바꿔야 하는 값이라면 state로 관리하고 부모에서 변경 함수를 내려줍니다.',
    },
    {
      id: 'react-q2',
      question: 'count가 0일 때 클릭 핸들러에서 아래 코드를 실행하면 다음 렌더링의 count는?',
      code: { lang: 'tsx', snippet: `setCount(count + 1);\nsetCount(count + 1);\nsetCount(count + 1);` },
      options: ['0', '1', '3', '에러'],
      answer: 1,
      explanation: 'count는 이번 렌더링의 스냅샷(0)이므로 세 번 모두 setCount(1)과 같습니다. 3을 원하면 함수형 업데이트를 사용합니다.',
    },
    {
      id: 'react-q3',
      question: '리스트 렌더링 시 key로 가장 적합한 값은?',
      options: ['Math.random()', '배열 인덱스', '데이터의 고유 id', '항목의 제목 텍스트'],
      answer: 2,
      explanation: 'key는 고유하고 렌더링 간 변하지 않아야 합니다. random은 매번 바뀌고, 인덱스는 순서 변경에 취약합니다.',
    },
    {
      id: 'react-q4',
      question: 'user 객체 state의 name만 바꾸는 올바른 방법은?',
      options: [
        "user.name = 'Kim'; setUser(user);",
        "setUser({ ...user, name: 'Kim' });",
        "setUser.name('Kim');",
        "user.setName('Kim');",
      ],
      answer: 1,
      explanation: '같은 객체를 수정하면 React가 변경을 감지하지 못합니다. 스프레드로 새 객체를 만들어야 합니다.',
    },
    {
      id: 'react-q5',
      question: 'JSX에서 HTML의 class 속성은 어떻게 쓸까?',
      options: ['class', 'className', 'cssClass', 'styleName'],
      answer: 1,
      explanation: 'class는 JavaScript 예약어이므로 JSX에서는 className을 사용합니다.',
    },
  ],
};
