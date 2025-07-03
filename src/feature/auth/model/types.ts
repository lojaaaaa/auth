import type { UserRole, UserType } from '@/shared/api';

export type AuthState = {
    user: UserType | null;
    role: UserRole;
    isAuthenticated: boolean;
    isLoading: boolean;
};

export type AuthActions = {
    login: (user: UserType, token: string) => void;
    logout: () => void;
    setLoading: (loading: boolean) => void;
};
