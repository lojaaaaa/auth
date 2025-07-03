import type { AxiosError } from 'axios';
import axios, {
    type AxiosInstance,
    type AxiosRequestHeaders,
    type InternalAxiosRequestConfig,
} from 'axios';

import { getToken, removeToken } from '../lib/utils';

export const apiInstance: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    } as AxiosRequestHeaders,
    withCredentials: true,
});

apiInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
        const token = getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
);

apiInstance.interceptors.response.use(
    (response) => response,
    (error: AxiosError): Promise<AxiosError> => {
        if (error.response?.status === 401) {
            removeToken();
        }
        return Promise.reject(error);
    },
);

export const apiClient = apiInstance;
