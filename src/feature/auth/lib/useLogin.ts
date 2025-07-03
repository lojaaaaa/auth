import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';

import { authApi, isAxiosError } from '@/shared/api';
import { ROUTES } from '@/shared/model/routes';

import { useAuthStore } from '../model/store';

export const useLogin = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const { login: loginStore, setLoading } = useAuthStore();
    const [error, setError] = useState<string | null>(null);

    const mutation = useMutation({
        mutationFn: authApi.login,
        onMutate: () => {
            setError(null);
            setLoading(true);
        },
        onSuccess: (response) => {
            loginStore(response.user, response.access_token);

            const redirectTo =
                location.state?.from?.pathname || ROUTES.PROJECTS;

            navigate(redirectTo, { replace: true });
        },
        onError: (err: unknown) => {
            if (isAxiosError(err)) {
                setError(err.response?.data?.message || 'Ошибка входа');
                return;
            }
            setError('Неизвестная ошибка');
        },
        onSettled: () => {
            setLoading(false);
        },
    });

    return {
        login: mutation.mutate,
        isLoading: mutation.status === 'pending',
        error,
    };
};
