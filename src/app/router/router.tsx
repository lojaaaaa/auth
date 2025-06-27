import { createBrowserRouter, Outlet, redirect } from 'react-router-dom';

import { ROUTES } from '@/shared/model/routes';

import { protectedLoader, ProtectedRoute } from './protected-route';
import { Providers } from '../providers/providers';

export const MainLayout = () => (
    <div className="h-full w-full">
        <main className="mx-auto my-0 max-w-screen-xl pt-10 px-2">
            <Outlet />
        </main>
    </div>
);

export const router = createBrowserRouter([
    {
        element: (
            <Providers>
                <MainLayout />
            </Providers>
        ),
        children: [
            {
                loader: protectedLoader,
                element: <ProtectedRoute />,
                children: [
                    {
                        path: ROUTES.PROJECTS,
                        lazy: () => import('@/pages/projects/projects.page'),
                    },
                ],
            },
            {
                path: ROUTES.LOGIN,
                lazy: () => import('@/pages/auth/login/login.page'),
            },
            {
                path: ROUTES.REGISTER,
                lazy: () => import('@/pages/auth/register/register.page'),
            },
            {
                path: ROUTES.NOT_FOUND,
                lazy: () => import('@/pages/notFound/not-found.page'),
            },
            {
                path: ROUTES.HOME,
                loader: () => redirect(ROUTES.LOGIN),
            },
        ],
    },
]);
