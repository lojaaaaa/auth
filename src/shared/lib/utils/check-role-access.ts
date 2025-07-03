import { roleHierarchy } from './../../model/config';
import type { UserRole } from '../../api';

export const checkRoleAccess = (
    userRole: UserRole,
    requiredRole: UserRole,
): boolean => {
    return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
};
