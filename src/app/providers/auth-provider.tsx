import type { ReactNode } from 'react';

import { useAuthInit } from '@/feature/auth';
import { Spin } from '@/shared/ui';

type AuthProviderProps = {
    children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const { isInitialized, isLoading } = useAuthInit();

    if (!isInitialized || isLoading) {
        return (
            <div className="flex h-screen w-full items-center justify-center">
                <Spin size="large" />
            </div>
        );
    }

    return <>{children}</>;
};
