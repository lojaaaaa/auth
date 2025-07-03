import type { AxiosRequestConfig } from 'axios';

import { UserRoles } from './auth/config';
import type { LoginResponse, UserType } from './auth/types';
import { apiClient } from './axios';

import { isAxiosError } from './types';

export const apiGet = async <T>(url: string, config?: AxiosRequestConfig) => {
    try {
        // TODO: Временное решение, пока нет бэка
        if (url === '/api/auth/me') {
            const token = localStorage.getItem('access_token');
            if (token === 'dskfdsfhRH32FDSK') {
                return {
                    id: 123,
                    name: 'Админ',
                    email: 'admin@admin.ru',
                    role: UserRoles.ADMIN,
                } as UserType;
            }
            throw new Error('Unauthorized');
        }

        const response = await apiClient.get<T>(url, config);
        return response.data;
    } catch (error) {
        if (isAxiosError(error)) {
            throw error;
        }
        throw new Error('Unknown error');
    }
};

export const apiPost = async <T, D>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig,
) => {
    try {
        // TODO: Временное решение, пока нет бэка
        if (
            data &&
            typeof data === 'object' &&
            'email' in data &&
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (data as any).email === 'admin@admin.ru'
        ) {
            return {
                user: {
                    id: 123,
                    name: 'Админ',
                    email: 'admin@admin.ru',
                    role: UserRoles.ADMIN,
                },
                access_token: 'dskfdsfhRH32FDSK',
            } as LoginResponse;
        }
        const response = await apiClient.post<T>(url, data, config);
        return response.data;
    } catch (error) {
        if (isAxiosError(error)) {
            throw error;
        }
        throw new Error('Unknown error');
    }
};

export const apiPut = async <T, D>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig,
) => {
    try {
        const response = await apiClient.put<T>(url, data, config);
        return response.data;
    } catch (error) {
        if (isAxiosError(error)) {
            throw error;
        }
        throw new Error('Unknown error');
    }
};

export const apiDelete = async <T>(
    url: string,
    config?: AxiosRequestConfig,
) => {
    try {
        const response = await apiClient.delete<T>(url, config);
        return response.data;
    } catch (error) {
        if (isAxiosError(error)) {
            throw error;
        }
        throw new Error('Unknown error');
    }
};

export const apiPatch = async <T, D>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig,
) => {
    try {
        const response = await apiClient.patch<T>(url, data, config);
        return response.data;
    } catch (error) {
        if (isAxiosError(error)) {
            throw error;
        }
        throw new Error('Unknown error');
    }
};
