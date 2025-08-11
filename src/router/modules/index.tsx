import { CircleLoading } from '@/components/loading';
import TTZZ from '@/pages';
import { AppRouteObject } from '@/types/router';
import { Suspense } from 'react';

const ttzzRoute: AppRouteObject = {
  path: 'ttzz',
  element: (
    <Suspense fallback={<CircleLoading />}>
      <TTZZ />
    </Suspense>
  ),
  meta: { label: '妥妥拽拽', key: `/ttzz` },
};

export default [ttzzRoute];
