import { ButtonLink } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="container" style={{ display: 'grid', justifyItems: 'center', gap: 16, paddingBlock: 64, textAlign: 'center' }}>
      <title>페이지를 찾을 수 없어요 · FE 도장깨기</title>
      <span style={{ fontSize: 64 }} aria-hidden="true">
        🥋❓
      </span>
      <h1>길을 잃었어요</h1>
      <p>존재하지 않는 도장입니다.</p>
      <ButtonLink to="/">로드맵으로 돌아가기</ButtonLink>
    </div>
  );
}
