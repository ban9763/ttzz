import { AppRouteObject } from '@/types/router';
import { Navigate } from 'react-router-dom';

export const addRouteRedirect = (routes: AppRouteObject[]): AppRouteObject[] => {
  const newRoutes = [...routes];

  if (newRoutes.length > 0) {
    // 找到第一个有path的子路由
    const firstChild = newRoutes[0];
    if (firstChild.path) {
      // 创建一个重定向组件
      const indexRoute: AppRouteObject = {
        index: true,
        element: <Navigate to={firstChild.path} replace />,
      };
      newRoutes.unshift(indexRoute);
    }
  }
  return newRoutes;
};

export default addRouteRedirect;
