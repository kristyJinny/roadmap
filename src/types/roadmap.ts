export type StageLevel = '입문' | '초급' | '중급' | '중상급' | '고급';

export interface CodeSample {
  lang: 'html' | 'css' | 'js' | 'tsx' | 'bash';
  snippet: string;
}

/** 이론 레슨 */
export interface Lesson {
  id: string;
  title: string;
  summary: string;
  body: string[];
  keyPoints: string[];
  code?: CodeSample;
}

/**
 * 실습 에디터 스타터 코드
 * - html / css / js : 바닐라 모드 (정의된 탭이 먼저 열림)
 * - react (+ css)   : React 모드. JSX/TSX로 작성하고 `export default function App` 을 자동 렌더링
 */
export interface PlaygroundFiles {
  html?: string;
  css?: string;
  js?: string;
  react?: string;
}

/** 실습 미션 */
export interface PracticeTask {
  id: string;
  title: string;
  description: string;
  difficulty: 1 | 2 | 3;
  hint?: string;
  starterCode?: CodeSample;
  /** 있으면 브라우저에서 바로 실행 가능한 코드 에디터 제공 */
  playground?: PlaygroundFiles;
}

/** 퀴즈 문항 */
export interface QuizQuestion {
  id: string;
  question: string;
  code?: CodeSample;
  options: string[];
  /** 정답 options 인덱스 */
  answer: number;
  explanation: string;
}

export interface Stage {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  emoji: string;
  /** CSS 변수 이름 ex) var(--stage-1) */
  color: string;
  level: StageLevel;
  estimatedHours: number;
  /** 도장에 찍히는 짧은 라벨 */
  stampLabel: string;
  lessons: Lesson[];
  practices: PracticeTask[];
  quiz: QuizQuestion[];
}

export type StageStatus = 'locked' | 'available' | 'in-progress' | 'cleared';
export type StageStep = 'theory' | 'practice' | 'quiz';
