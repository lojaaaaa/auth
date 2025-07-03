import type { AxiosError } from 'axios';

export type ApiErrorResponse = {
    message: string;
    code?: string;
};

export const isAxiosError = (
    error: unknown,
): error is AxiosError<ApiErrorResponse> => {
    return (error as AxiosError).isAxiosError === true;
};
