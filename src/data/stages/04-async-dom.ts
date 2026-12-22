import type { Stage } from '@/types/roadmap';

export const stage04: Stage = {
  id: 4,
  slug: 'async-dom',
  title: '비동기 & DOM',
  subtitle: '이벤트 루프, fetch, 그리고 이벤트 다루기',
  emoji: '🔄',
  color: 'var(--stage-4)',
  level: '중급',
  estimatedHours: 12,
  stampLabel: 'ASYNC',
  lessons: [
    {
      id: 'async-1',
      title: '이벤트 루프 이해하기',
      summary: '콜 스택, 마이크로태스크, 매크로태스크의 실행 순서.',
      body: [
        'JavaScript는 싱글 스레드입니다. 동기 코드가 콜 스택에서 모두 실행된 뒤, 이벤트 루프가 대기 중인 작업을 꺼내 실행합니다.',
        'Promise의 then/await 이후 코드는 마이크로태스크, setTimeout은 매크로태스크입니다. 마이크로태스크 큐가 항상 먼저 비워집니다.',
      ],
      keyPoints: ['동기 코드 → 마이크로태스크 → 매크로태스크', 'Promise.then은 setTimeout보다 먼저', '무거운 동기 작업은 화면을 멈춘다'],
      code: {
        lang: 'js',
        snippet: `console.log('1');
setTimeout(() => console.log('4'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('2');
// 1 → 2 → 3 → 4`,
      },
    },
    {
      id: 'async-2',
      title: 'Promise · async/await · fetch',
      summary: '비동기 흐름을 동기 코드처럼 읽히게 작성합니다.',
      body: [
        'async 함수는 항상 Promise를 반환하고, await로 결과를 기다립니다. 에러 처리는 try/catch로 합니다.',
        'fetch는 네트워크 실패에서만 reject 됩니다. 404/500 응답은 정상 resolve되므로 response.ok를 직접 확인해야 합니다. 독립적인 여러 요청은 Promise.all로 병렬 처리합니다.',
      ],
      keyPoints: ['response.ok 체크 필수', '병렬은 Promise.all / allSettled', 'AbortController로 요청 취소'],
      code: {
        lang: 'js',
        snippet: `async function getUser(id, signal) {
  const res = await fetch('/api/users/' + id, { signal });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}

const controller = new AbortController();
const [user, posts] = await Promise.all([
  getUser(1, controller.signal),
  fetch('/api/posts').then((r) => r.json()),
]);`,
      },
    },
    {
      id: 'async-3',
      title: 'DOM 조작과 이벤트 위임',
      summary: '이벤트 버블링을 활용해 리스너 하나로 여러 요소를 처리합니다.',
      body: [
        '이벤트는 타깃에서 시작해 부모 방향으로 버블링됩니다. 그래서 부모 하나에 리스너를 달고 event.target.closest()로 실제 클릭 대상을 판별할 수 있습니다.',
        '이벤트 위임은 동적으로 추가되는 요소에도 자동으로 동작하고, 리스너 수를 줄여 메모리에도 유리합니다.',
      ],
      keyPoints: ['버블링: 자식 → 부모', 'closest()로 대상 찾기', '동적 요소에도 동작'],
      code: {
        lang: 'js',
        snippet: `const list = document.querySelector('.todo-list');

list.addEventListener('click', (e) => {
  const button = e.target.closest('[data-action="delete"]');
  if (!button) return;
  button.closest('li').remove();
});`,
      },
    },
  ],
  practices: [
    {
      id: 'async-p1',
      title: '실행 순서 맞히기',
      description: 'console.log, setTimeout, Promise, async/await가 섞인 코드 5개를 직접 작성하고 출력 순서를 예측 → 실행해 확인하세요.',
      difficulty: 1,
      playground: {
        js: `// 실행 전에 출력 순서를 먼저 예측해 보세요!
console.log('1. sync start');

setTimeout(() => console.log('?. timeout'), 0);

Promise.resolve().then(() => console.log('?. promise then'));

(async () => {
  console.log('?. async 함수 시작');
  await null;
  console.log('?. await 이후');
})();

queueMicrotask(() => console.log('?. microtask'));

console.log('?. sync end');`,
      },
    },
    {
      id: 'async-p2',
      title: '사용자 검색 UI',
      description: 'JSONPlaceholder API로 사용자 목록을 불러와 렌더링하고, 로딩·에러 상태를 표시하세요. 새 검색 시 이전 요청은 AbortController로 취소합니다.',
      difficulty: 3,
      hint: 'https://jsonplaceholder.typicode.com/users',
      playground: {
        html: `<input id="q" placeholder="이름 검색" />
<p id="status"></p>
<ul id="list"></ul>`,
        css: `input { padding: 8px; width: 240px; }
#status { color: #666; font-size: 14px; }`,
        js: `const $q = document.querySelector('#q');
const $status = document.querySelector('#status');
const $list = document.querySelector('#list');
let controller;

async function search(keyword) {
  controller?.abort(); // 이전 요청 취소
  controller = new AbortController();
  $status.textContent = '불러오는 중…';

  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users', {
      signal: controller.signal,
    });
    // TODO: res.ok 확인
    const users = await res.json();
    // TODO: keyword로 filter 후 $list 렌더링
    console.log(users.length + '명 로드');
    $status.textContent = '';
  } catch (err) {
    if (err.name === 'AbortError') return;
    $status.textContent = '에러: ' + err.message;
  }
}

$q.addEventListener('input', (e) => search(e.target.value));
search('');`,
      },
    },
    {
      id: 'async-p3',
      title: '이벤트 위임 Todo',
      description: 'ul 하나에만 click 리스너를 달아 완료 토글·삭제가 모두 동작하는 Todo 리스트를 만드세요.',
      difficulty: 2,
      playground: {
        html: `<form id="add">
  <input name="title" placeholder="할 일 입력" required />
  <button>추가</button>
</form>
<ul class="todo-list">
  <li><span data-action="toggle">이벤트 위임 공부</span> <button data-action="delete">삭제</button></li>
</ul>`,
        css: `.todo-list { padding: 0; list-style: none; }
.todo-list li { display: flex; gap: 8px; padding: 6px 0; }
.done { text-decoration: line-through; color: #999; }
[data-action="toggle"] { cursor: pointer; }`,
        js: `const list = document.querySelector('.todo-list');

document.querySelector('#add').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = e.target.title.value;
  list.insertAdjacentHTML(
    'beforeend',
    '<li><span data-action="toggle">' + title + '</span> <button data-action="delete">삭제</button></li>'
  );
  e.target.reset();
});

// TODO: list 하나에만 click 리스너 → closest()로 toggle / delete 분기
`,
      },
    },
  ],
  quiz: [
    {
      id: 'async-q1',
      question: '다음 코드의 출력 순서는?',
      code: {
        lang: 'js',
        snippet: `console.log('A');
setTimeout(() => console.log('B'));
Promise.resolve().then(() => console.log('C'));
console.log('D');`,
      },
      options: ['A B C D', 'A D B C', 'A D C B', 'A C D B'],
      answer: 2,
      explanation: '동기(A, D) → 마이크로태스크(C) → 매크로태스크(B) 순서입니다.',
    },
    {
      id: 'async-q2',
      question: 'fetch 요청이 404 응답을 받으면?',
      options: [
        'Promise가 reject 된다',
        'Promise는 resolve되고 response.ok가 false다',
        '자동으로 재시도한다',
        'undefined를 반환한다',
      ],
      answer: 1,
      explanation: 'fetch는 네트워크 오류일 때만 reject됩니다. HTTP 에러는 response.ok / status로 확인해야 합니다.',
    },
    {
      id: 'async-q3',
      question: '서로 독립적인 여러 요청을 병렬로 보내고 모두 끝날 때까지 기다리려면?',
      options: ['for 문 안에서 await', 'Promise.all', 'setTimeout', 'Promise.race'],
      answer: 1,
      explanation: 'Promise.all은 모든 Promise가 resolve될 때까지 기다리며 요청을 병렬로 처리합니다.',
    },
    {
      id: 'async-q4',
      question: '이벤트 위임이 가능한 이유는?',
      options: ['이벤트 캡처링', '이벤트 버블링', 'preventDefault', '이벤트 루프'],
      answer: 1,
      explanation: '자식에서 발생한 이벤트가 부모로 전파(버블링)되기 때문에 부모에서 처리할 수 있습니다.',
    },
    {
      id: 'async-q5',
      question: '진행 중인 fetch 요청을 취소할 때 사용하는 것은?',
      options: ['clearTimeout', 'AbortController', 'Promise.reject', 'removeEventListener'],
      answer: 1,
      explanation: 'AbortController의 signal을 fetch에 전달하고 abort()를 호출하면 요청이 취소됩니다.',
    },
  ],
};
