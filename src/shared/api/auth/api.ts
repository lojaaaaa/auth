import type { LoginData, LoginResponse, UserType } from './types';
import { apiGet, apiPost } from '../api-methods';

export const authApi = {
    login: (data: LoginData) =>
        apiPost<LoginResponse, LoginData>('/api/auth/login', data),

    logout: () => apiPost('/api/auth/logout'),

    getMe: () => apiGet<UserType>('/api/auth/me'),
};
