import { Suspense } from 'react';
import { createBrowserRouter, Outlet, redirect } from 'react-router-dom';

import { MainLayout, RouteLoadingLayout } from '@/feature/layouts/main-layout';
import { WithSiderLayout } from '@/feature/layouts/with-sider-layout';
import { ROUTES } from '@/shared/model/routes';

import { protectedLoader, ProtectedRoute } from './protected-route';
import { Providers } from '../providers/providers';

export const router = createBrowserRouter([
    {
        element: (
            <Providers>
                <Suspense fallback={<RouteLoadingLayout />}>
                    <Outlet />
                </Suspense>
            </Providers>
        ),
        children: [
            {
                element: <MainLayout />,
                children: [
                    {
                        element: <ProtectedRoute requiredRole="guest" />,
                        children: [
                            {
                                path: ROUTES.LOGIN,
                                lazy: () => import('@/pages/auth/login.page'),
                            },
                        ],
                    },
                    {
                        path: ROUTES.NOT_FOUND,
                        lazy: () => import('@/pages/notFound/not-found.page'),
                    },
                    {
                        path: ROUTES.HOME,
                        lazy: () => import('@/pages/home/home.page'),
                    },
                    // TODO: Временная страница для управления авторизации до тех пор, пока нет бэка
                    {
                        path: ROUTES.TEST,
                        lazy: () => import('@/pages/test-admin/test.page'),
                    },
                ],
            },
            {
                loader: protectedLoader,
                element: <ProtectedRoute />,
                children: [
                    {
                        element: <WithSiderLayout />,
                        children: [
                            {
                                path: ROUTES.PROJECTS,
                                lazy: () =>
                                    import('@/pages/projects/projects.page'),
                            },
                            {
                                element: (
                                    <ProtectedRoute requiredRole="admin" />
                                ),
                                children: [
                                    {
                                        path: ROUTES.ADMIN,
                                        lazy: () =>
                                            import('@/pages/admin/admin.page'),
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
            {
                path: ROUTES.NOT_FOUND,
                loader: () => redirect(ROUTES.NOT_FOUND),
            },
        ],
    },
]);
