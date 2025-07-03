export const TOKEN_KEY = 'access_token';

export const getToken = (): string | null => {
    if (typeof localStorage !== 'undefined') {
        return localStorage.getItem(TOKEN_KEY);
    }
    return null;
};

export const setToken = (token: string): void => {
    if (typeof localStorage !== 'undefined') {
        localStorage.setItem(TOKEN_KEY, token);
    }
};

export const removeToken = (): void => {
    if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(TOKEN_KEY);
    }
};
