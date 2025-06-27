export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',
    PROJECTS: '/projects',
    PROJECT: '/projects/:projectId',
    NOT_FOUND: '*',
} as const;

export type PathParams = {
    [ROUTES.PROJECTS]: {
        PROJECT: string;
    };
};
