import { CircleLoading } from '@/components/loading';
import { Layout } from 'antd';
import { Suspense } from 'react';
import { Outlet } from 'react-router';
import s from './index.module.scss';


const OutLayout = () => {

  return (
    <Layout className={s.layout}>
      <Suspense fallback={<CircleLoading />}>
        <Outlet />
      </Suspense>
    </Layout>
  );
};

export default OutLayout;
