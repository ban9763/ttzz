import { usePermissionRoutes } from '@/router/hooks/use-permission-routes';
import { RouteObject, RouterProvider, createBrowserRouter } from 'react-router-dom';
import Page404 from '../components/errorPage/Page404';
import { AppRouteObject } from '../types/router';
import Layout from './componets/layout';
import ProtectedRoute from './componets/protectedRoute';

const NO_MATCHED_ROUTE: AppRouteObject = {
  path: '*',
  element: <Page404 />,
};

const Router = () => {
  const pageMemuRoutes = usePermissionRoutes();

  const PROTECTED_ROUTE: AppRouteObject = {
    path: '/',
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [...pageMemuRoutes],
  };

  const routes = [PROTECTED_ROUTE, NO_MATCHED_ROUTE] as RouteObject[];

  const router = createBrowserRouter(routes);

  return <RouterProvider router={router} />;
};

export default Router;
