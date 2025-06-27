import { Outlet, redirect } from 'react-router-dom';
import { Navigate } from 'react-router-dom';

import { ROUTES } from '@/shared/model/routes';

export function ProtectedRoute() {
    const session = false;

    if (!session) {
        return <Navigate to={ROUTES.LOGIN} />;
    }

    return <Outlet />;
}

export async function protectedLoader() {
    const token = false;

    if (!token) {
        return redirect(ROUTES.LOGIN);
    }

    return null;
}
