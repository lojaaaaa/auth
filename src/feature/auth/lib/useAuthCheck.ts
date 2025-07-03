import { useQuery } from '@tanstack/react-query';

import { authApi } from '@/shared/api';
import { getToken } from '@/shared/lib/utils';

import { useAuthStore } from '../model/store';

export const useAuthCheck = () => {
    const { login, logout, setLoading } = useAuthStore();

    return useQuery({
        queryKey: ['auth-check'],
        queryFn: async () => {
            try {
                setLoading(true);

                const token = getToken();
                if (!token) {
                    logout();
                    return null;
                }

                const response = await authApi.getMe();
                login(response, token);
                return response;
            } catch (error) {
                logout();
                throw error;
            } finally {
                setLoading(false);
            }
        },
        retry: false,
        staleTime: 1000 * 60 * 5, // 5 минут
        enabled: !!getToken(),
    });
};
