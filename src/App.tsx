import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { ProgressProvider } from '@/features/progress/ProgressProvider';
import { ThemeProvider } from '@/features/theme/ThemeProvider';
import { Layout } from '@/components/layout/Layout';
import { HomePage } from '@/pages/HomePage';
import { StagePage } from '@/pages/StagePage';
import { StampsPage } from '@/pages/StampsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

// 학습 내용(STAGE 7) 그대로: 자주 안 쓰는 페이지는 코드 스플리팅
const StyleGuidePage = lazy(() => import('@/pages/StyleGuidePage'));

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'stage/:stageId', element: <StagePage /> },
      { path: 'stamps', element: <StampsPage /> },
      {
        path: 'styleguide',
        element: (
          <Suspense fallback={<p className="container">불러오는 중…</p>}>
            <StyleGuidePage />
          </Suspense>
        ),
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
],
{ basename: import.meta.env.BASE_URL }
);

export function App() {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <RouterProvider router={router} />
      </ProgressProvider>
    </ThemeProvider>
  );
}
