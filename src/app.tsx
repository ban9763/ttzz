import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import 'dayjs/locale/zh-cn';
import { Suspense } from 'react';
import { ProgressBar } from './components/progressBar';
import './main.css';
import Router from './router';

const AppComponent = () => {
  return (
    <ConfigProvider locale={zhCN}>
      <Suspense>
        <ProgressBar />
        <Router />
      </Suspense>
    </ConfigProvider>
  );
};

export default AppComponent;
