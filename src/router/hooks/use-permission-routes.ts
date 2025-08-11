import { AppRouteObject } from '@/types/router';
import { useMemo } from 'react';
import addRouteRedirect from './use-route-redirect';

const getRoutesFromModules = () => {
  const menuModules: AppRouteObject[] = [];
  const modules = import.meta.glob('../modules/**/*.tsx', {
    eager: true,
  });

  for (const key in modules) {
    const mod = (modules as any)[key].default || {};
    const modList = Array.isArray(mod) ? [...mod] : [mod];
    menuModules.push(...modList);
  }
  return menuModules;
};

export const usePermissionRoutes = () => {
  const allRoutes = useMemo(() => getRoutesFromModules(), []);

  return useMemo(() => {
    return addRouteRedirect(allRoutes);
  }, [allRoutes]);
};
