import { Navigate, Outlet, redirect, useLocation } from 'react-router-dom';

import { useAuthStore } from '@/feature/auth';
import { type UserRole, UserRoles } from '@/shared/api';
import { checkRoleAccess, getToken } from '@/shared/lib/utils';
import { ROUTES } from '@/shared/model/routes';

export const ProtectedRoute = ({
    requiredRole = 'user',
}: {
    requiredRole?: UserRole;
}) => {
    const location = useLocation();
    const { isAuthenticated, role } = useAuthStore();

    if (requiredRole === UserRoles.GUEST) {
        return isAuthenticated ? (
            <Navigate to={ROUTES.PROJECTS} replace />
        ) : (
            <Outlet />
        );
    }

    if (!isAuthenticated) {
        return (
            <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />
        );
    }

    const hasAccess = checkRoleAccess(role, requiredRole);

    if (!hasAccess) {
        return <Navigate to={location.state?.from || ROUTES.HOME} replace />;
    }

    return <Outlet />;
};

export const protectedLoader = async () => {
    const token = getToken();

    if (!token) {
        return redirect(ROUTES.LOGIN);
    }

    return null;
};
