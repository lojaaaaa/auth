import { create } from 'zustand';

import { UserRoles } from '@/shared/api';
import { removeToken, setToken } from '@/shared/lib/utils';

import type { AuthActions, AuthState } from './types';

const initialState: AuthState = {
    user: null,
    role: UserRoles.GUEST,
    isAuthenticated: false,
    isLoading: false,
};

export const useAuthStore = create<AuthState & AuthActions>((set) => ({
    ...initialState,

    login: (user, token) => {
        setToken(token);
        set({
            user,
            role: user.role,
            isAuthenticated: true,
            isLoading: false,
        });
    },

    logout: () => {
        removeToken();
        set({
            user: null,
            role: UserRoles.GUEST,
            isAuthenticated: false,
        });
    },

    setLoading: (loading) => set({ isLoading: loading }),
}));
