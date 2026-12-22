import type { Stage } from '@/types/roadmap';

export const stage03: Stage = {
  id: 3,
  slug: 'javascript',
  title: '모던 JavaScript',
  subtitle: 'ES2015+ 문법으로 생각하는 법',
  emoji: '⚡',
  color: 'var(--stage-3)',
  level: '초급',
  estimatedHours: 14,
  stampLabel: 'JS',
  lessons: [
    {
      id: 'js-1',
      title: '변수 · 스코프 · 클로저',
      summary: 'const/let의 블록 스코프와, 함수가 환경을 기억하는 클로저.',
      body: [
        'var 대신 const를 기본으로, 재할당이 필요할 때만 let을 씁니다. const는 "재할당 금지"일 뿐 객체 내부 값 변경은 막지 않습니다.',
        '클로저는 함수가 선언될 당시의 렉시컬 환경(외부 변수)을 기억하는 것입니다. 상태를 숨기거나 이벤트 핸들러, React 훅 동작을 이해하는 핵심 개념입니다.',
      ],
      keyPoints: ['기본은 const', 'const 배열/객체는 내부 변경 가능', '클로저 = 함수 + 기억된 외부 변수'],
      code: {
        lang: 'js',
        snippet: `function createCounter() {
  let count = 0; // 외부에서 직접 접근 불가
  return {
    increase: () => ++count,
    get: () => count,
  };
}

const counter = createCounter();
counter.increase();
counter.get(); // 1`,
      },
    },
    {
      id: 'js-2',
      title: '배열 메서드 · 구조분해 · 스프레드',
      summary: 'map / filter / reduce 와 불변 업데이트 패턴.',
      body: [
        'map은 변환, filter는 걸러내기, find는 하나 찾기, reduce는 누적 계산입니다. 원본을 바꾸지 않고 새 배열을 반환하므로 React 상태 관리와 궁합이 좋습니다.',
        '구조분해 할당으로 필요한 값만 꺼내고, 스프레드(...)로 객체·배열을 복사하며 일부만 바꾸는 "불변 업데이트"를 할 수 있습니다.',
      ],
      keyPoints: ['원본을 바꾸지 않는 메서드 선호', '{ ...obj, key: value } 불변 업데이트', 'toSorted / toSpliced 등 ES2023 메서드'],
      code: {
        lang: 'js',
        snippet: `const users = [
  { id: 1, name: 'Kim', active: true },
  { id: 2, name: 'Lee', active: false },
];

const names = users.filter((u) => u.active).map((u) => u.name);

const { name, ...rest } = users[0];
const updated = users.map((u) =>
  u.id === 2 ? { ...u, active: true } : u
);`,
      },
    },
    {
      id: 'js-3',
      title: 'ES Modules와 안전한 값 접근',
      summary: 'import/export, 옵셔널 체이닝(?.), 널 병합(??).',
      body: [
        'ES Modules는 파일 단위로 코드를 나누고 import/export로 연결합니다. named export는 이름이 명확해 자동완성·리팩터링에 유리합니다.',
        '?. 는 중간 값이 null/undefined면 에러 대신 undefined를 반환하고, ?? 는 null/undefined일 때만 기본값을 사용합니다(0, 빈 문자열은 유지).',
      ],
      keyPoints: ['named export 권장', 'a?.b?.c', 'a ?? 기본값 (0은 유지)', 'a || 기본값 (0도 대체)'],
      code: {
        lang: 'js',
        snippet: `// utils/format.js
export const formatPrice = (n) => n.toLocaleString('ko-KR') + '원';

// main.js
import { formatPrice } from './utils/format.js';

const city = user?.address?.city ?? '미입력';
const count = data.count ?? 0;`,
      },
    },
  ],
  practices: [
    {
      id: 'js-p1',
      title: '장바구니 합계 계산기',
      description: '상품 배열에서 수량 × 가격의 합계를 reduce로 구하고, 품절 상품을 filter로 제외하세요.',
      difficulty: 1,
      playground: {
        js: `const cart = [
  { name: '키보드', price: 89000, qty: 1, soldOut: false },
  { name: '마우스', price: 39000, qty: 2, soldOut: false },
  { name: '모니터', price: 329000, qty: 1, soldOut: true },
];

// TODO: filter + reduce 로 total 계산
const total = 0;

console.log('합계:', total.toLocaleString('ko-KR') + '원'); // 기대값: 167,000원`,
      },
    },
    {
      id: 'js-p2',
      title: '불변 업데이트 연습',
      description: 'todos 배열에서 특정 id의 done만 토글하는 함수 toggleTodo(todos, id)를 원본 변경 없이 작성하세요.',
      difficulty: 2,
      playground: {
        js: `const todos = [
  { id: 1, title: 'HTML 복습', done: true },
  { id: 2, title: 'CSS Grid 연습', done: false },
];

function toggleTodo(todos, id) {
  // TODO: map + spread 로 새 배열 반환
}

const next = toggleTodo(todos, 2);
console.log(next);
console.log('원본 유지?', todos[1].done === false);
console.log('새 배열?', next !== todos);`,
      },
    },
    {
      id: 'js-p3',
      title: '모듈 분리하기',
      description: '앞의 두 기능을 utils 모듈로 분리하고 named export / import 로 연결하세요.',
      difficulty: 1,
    },
  ],
  quiz: [
    {
      id: 'js-q1',
      question: 'const로 선언한 배열에 push를 하면?',
      code: { lang: 'js', snippet: `const list = [1, 2];\nlist.push(3);` },
      options: ['TypeError 발생', '정상 동작한다 ([1, 2, 3])', '무시된다', 'SyntaxError 발생'],
      answer: 1,
      explanation: 'const는 변수 재할당만 막습니다. 참조하는 배열 내부의 변경은 가능합니다.',
    },
    {
      id: 'js-q2',
      question: '[1, 2, 3].map((n) => n * 2) 의 결과는?',
      options: ['[1, 2, 3]', '[2, 4, 6]', '12', 'undefined'],
      answer: 1,
      explanation: 'map은 각 요소를 변환한 새 배열을 반환합니다.',
    },
    {
      id: 'js-q3',
      question: '클로저에 대한 설명으로 옳은 것은?',
      options: [
        '함수 실행이 끝나면 외부 변수는 모두 사라진다',
        '함수가 선언된 시점의 외부 변수 환경을 기억한다',
        '클래스에서만 사용할 수 있다',
        '전역 변수만 참조할 수 있다',
      ],
      answer: 1,
      explanation: '클로저는 함수와 그 함수가 선언된 렉시컬 환경의 조합입니다.',
    },
    {
      id: 'js-q4',
      question: 'user.address가 undefined일 때 user?.address?.city 의 결과는?',
      options: ['TypeError', 'null', 'undefined', '빈 문자열'],
      answer: 2,
      explanation: '옵셔널 체이닝은 중간 값이 null/undefined이면 즉시 undefined를 반환합니다.',
    },
    {
      id: 'js-q5',
      question: 'const a = 0; 일 때 a ?? 10 의 결과는?',
      options: ['0', '10', 'undefined', 'false'],
      answer: 0,
      explanation: '?? 는 null/undefined일 때만 오른쪽 값을 사용합니다. 0은 그대로 유지됩니다. (a || 10 이었다면 10)',
    },
  ],
};
