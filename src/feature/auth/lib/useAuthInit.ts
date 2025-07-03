import { useAuthCheck } from './useAuthCheck';
import { useAuthStore } from '../model/store';

export const useAuthInit = () => {
    const { isAuthenticated, isLoading } = useAuthStore();
    const { isLoading: isCheckingAuth, error } = useAuthCheck();

    return {
        isInitialized: !isCheckingAuth,
        isAuthenticated,
        isLoading: isLoading || isCheckingAuth,
        error,
    };
};
