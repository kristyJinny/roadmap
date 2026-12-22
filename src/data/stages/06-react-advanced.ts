import type { Stage } from '@/types/roadmap';

export const stage06: Stage = {
  id: 6,
  slug: 'react-advanced',
  title: 'React 심화 & TypeScript',
  subtitle: '훅 설계, 타입 안정성, React 19',
  emoji: '🧠',
  color: 'var(--stage-6)',
  level: '중상급',
  estimatedHours: 18,
  stampLabel: 'ADV',
  lessons: [
    {
      id: 'adv-1',
      title: 'Effect와 커스텀 훅',
      summary: 'useEffect는 "외부 시스템과의 동기화"에만 사용합니다.',
      body: [
        'useEffect는 네트워크, 브라우저 API, 타이머처럼 React 바깥과 동기화할 때 씁니다. props/state로 계산 가능한 값은 Effect가 아니라 렌더링 중에 계산합니다.',
        '반복되는 상태 로직은 use로 시작하는 커스텀 훅으로 추출합니다. 커스텀 훅은 "상태 자체"가 아니라 "상태 로직"을 공유합니다.',
      ],
      keyPoints: ['파생 값은 Effect 대신 계산', '클린업 함수로 구독 해제', '커스텀 훅은 use로 시작'],
      code: {
        lang: 'tsx',
        snippet: `function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}`,
      },
    },
    {
      id: 'adv-2',
      title: 'TypeScript로 컴포넌트 타입 잡기',
      summary: 'props 타입, 유니온 variant, HTML 속성 확장.',
      body: [
        'props는 interface 또는 type으로 정의합니다. variant처럼 정해진 값은 문자열 유니온 타입으로 제한하면 오타를 컴파일 단계에서 잡을 수 있습니다.',
        'ComponentProps<"button">을 확장하면 onClick, disabled, aria-* 등 네이티브 속성을 그대로 받을 수 있어 디자인 시스템 컴포넌트 설계에 유용합니다.',
      ],
      keyPoints: ["유니온 타입: 'sm' | 'md' | 'lg'", 'ComponentProps<"button"> 확장', 'any 대신 unknown'],
      code: {
        lang: 'tsx',
        snippet: `import type { ComponentProps } from 'react';

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
};

export function Button({ variant = 'primary', size = 'md', ...rest }: ButtonProps) {
  return <button data-variant={variant} data-size={size} {...rest} />;
}`,
      },
    },
    {
      id: 'adv-3',
      title: 'React 19의 새로운 기능',
      summary: 'Actions, useActionState, useOptimistic, use, ref as prop.',
      body: [
        'React 19에서는 form의 action에 함수를 넘기고, useActionState로 제출 결과와 pending 상태를 함께 관리할 수 있습니다. useOptimistic은 서버 응답 전 UI를 먼저 업데이트합니다.',
        'use()로 Promise나 Context를 읽을 수 있고, ref는 일반 prop으로 전달되어 forwardRef가 필요 없습니다. <Context value>로 Provider를 바로 렌더링할 수도 있습니다.',
      ],
      keyPoints: ['useActionState로 폼 상태', 'ref는 일반 prop', '<Context value={...}>', 'use(Context)'],
      code: {
        lang: 'tsx',
        snippet: `function SubscribeForm() {
  const [state, formAction, isPending] = useActionState(
    async (_prev: string | null, formData: FormData) => {
      const email = formData.get('email');
      const ok = await subscribe(email);
      return ok ? '구독 완료!' : '다시 시도해 주세요';
    },
    null
  );

  return (
    <form action={formAction}>
      <input name="email" type="email" />
      <button disabled={isPending}>구독</button>
      {state && <p>{state}</p>}
    </form>
  );
}`,
      },
    },
  ],
  practices: [
    {
      id: 'adv-p1',
      title: 'useLocalStorage 훅',
      description: 'useState와 같은 사용법이면서 값이 localStorage에 저장·복원되는 제네릭 커스텀 훅 useLocalStorage<T>(key, initial)을 만드세요.',
      difficulty: 2,
      hint: '에디터 미리보기의 localStorage는 실행할 때마다 비워지는 메모리 저장소예요. "다시 마운트" 버튼으로 값이 복원되는지 확인하세요.',
      playground: {
        react: `import { useEffect, useState } from 'react';

function useLocalStorage<T>(key: string, initial: T) {
  // TODO: lazy initializer로 localStorage 값 읽기 (JSON.parse)
  const [value, setValue] = useState<T>(initial);

  // TODO: value가 바뀌면 localStorage에 저장 (JSON.stringify)
  useEffect(() => {}, [key, value]);

  return [value, setValue] as const;
}

function Profile() {
  const [name, setName] = useLocalStorage('name', '');
  const [count, setCount] = useLocalStorage('count', 0);

  return (
    <div className="box">
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="이름" />
      <button onClick={() => setCount(count + 1)}>클릭 {count}</button>
    </div>
  );
}

export default function App() {
  const [mounted, setMounted] = useState(true);
  return (
    <>
      <button onClick={() => setMounted((m) => !m)}>
        {mounted ? '언마운트' : '다시 마운트'}
      </button>
      {mounted && <Profile />}
    </>
  );
}`,
        css: `.box { display: flex; gap: 8px; margin-top: 12px; }
input { padding: 6px; }`,
      },
    },
    {
      id: 'adv-p2',
      title: '타입 안전한 디자인 시스템',
      description: 'Button, Badge, Input 컴포넌트를 TypeScript로 작성하고, 네이티브 속성(ComponentProps)을 확장해 모두 전달되게 하세요.',
      difficulty: 2,
      hint: '에디터는 타입을 제거하고 실행만 해요(타입 검사는 안 함). 타입 체크는 로컬 프로젝트에서 tsc로 확인하세요.',
      playground: {
        react: `import type { ComponentProps } from 'react';

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'primary' | 'ghost';
};

function Button({ variant = 'primary', className, ...rest }: ButtonProps) {
  const classes = ['btn', 'btn--' + variant, className].filter(Boolean).join(' ');
  return <button className={classes} {...rest} />;
}

// TODO: Badge — tone?: 'success' | 'warning' 을 받는 span
// TODO: Input — label: string 을 받고 ComponentProps<'input'> 을 확장 (useId로 연결)

export default function App() {
  return (
    <div className="stack">
      <Button onClick={() => console.log('clicked!')}>Primary</Button>
      <Button variant="ghost" aria-label="닫기">✕</Button>
    </div>
  );
}`,
        css: `.stack { display: flex; gap: 8px; align-items: center; }
.btn { padding: 8px 14px; border: 2px solid #222; border-radius: 8px; font-weight: 700; }
.btn--primary { background: #7048e8; color: #fff; }
.btn--ghost { background: transparent; border-color: transparent; }`,
      },
    },
    {
      id: 'adv-p3',
      title: 'useActionState 폼',
      description: '뉴스레터 구독 폼을 useActionState로 구현하고, 제출 중 버튼 비활성화와 결과 메시지를 표시하세요.',
      difficulty: 3,
      hint: '서버가 없다면 setTimeout을 감싼 Promise로 지연을 흉내 내세요.',
      playground: {
        react: `import { useActionState } from 'react';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// 가짜 API: 1초 뒤 @ 포함 여부로 성공/실패
async function subscribe(email: string) {
  await wait(1000);
  return email.includes('@');
}

export default function App() {
  // TODO: useActionState로 [message, formAction, isPending] 만들기
  //  - action: formData에서 email을 꺼내 subscribe 호출
  //  - 성공/실패 메시지를 반환

  return (
    <form>
      <input name="email" placeholder="you@example.com" />
      <button>구독</button>
    </form>
  );
}`,
        css: `form { display: flex; gap: 8px; }
input { padding: 8px; width: 220px; }`,
      },
    },
  ],
  quiz: [
    {
      id: 'adv-q1',
      question: 'useEffect(fn, []) 의 의존성 배열이 빈 배열일 때 동작은?',
      options: [
        '매 렌더링마다 실행',
        '컴포넌트가 화면에 나타날 때(마운트) 실행',
        '절대 실행되지 않음',
        'state가 바뀔 때마다 실행',
      ],
      answer: 1,
      explanation: '마운트 시 실행되고 언마운트 시 클린업됩니다. 개발 모드 StrictMode에서는 검증을 위해 한 번 더 실행됩니다.',
    },
    {
      id: 'adv-q2',
      question: '커스텀 훅의 이름 규칙은?',
      options: ['hook으로 시작', 'use로 시작', '대문자로 시작', '규칙 없음'],
      answer: 1,
      explanation: 'use로 시작해야 React와 린터가 훅 규칙을 적용할 수 있습니다.',
    },
    {
      id: 'adv-q3',
      question: 'firstName, lastName state로 fullName을 만들 때 가장 좋은 방법은?',
      options: [
        'fullName state를 만들고 useEffect로 동기화',
        '렌더링 중에 const fullName = firstName + lastName 으로 계산',
        'useRef에 저장',
        'Context로 관리',
      ],
      answer: 1,
      explanation: '계산 가능한 값은 state/Effect가 아니라 렌더링 중에 계산합니다. 불필요한 리렌더와 버그를 줄입니다.',
    },
    {
      id: 'adv-q4',
      question: 'React 19에서 폼 action의 결과와 pending 상태를 함께 관리하는 훅은?',
      options: ['useFormState', 'useActionState', 'useTransition', 'useReducer'],
      answer: 1,
      explanation: 'useActionState는 [state, formAction, isPending]을 반환합니다. (이전 Canary의 useFormState가 이름이 바뀐 것)',
    },
    {
      id: 'adv-q5',
      question: 'React 19에서 함수 컴포넌트에 ref를 전달하는 방법은?',
      options: [
        'forwardRef로 반드시 감싸야 한다',
        'ref를 일반 prop처럼 받을 수 있다',
        '함수 컴포넌트에는 ref를 줄 수 없다',
        'useImperativeHandle만 가능하다',
      ],
      answer: 1,
      explanation: 'React 19부터 ref는 일반 prop으로 전달되며, forwardRef는 점차 사용되지 않을 예정입니다.',
    },
  ],
};
