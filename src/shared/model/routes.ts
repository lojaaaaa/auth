export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    ADMIN: '/admin',
    PROJECTS: '/projects',
    PROJECT: '/projects/:projectId',
    NOT_FOUND: '*',
    TEST: '/test',
} as const;

export type RoutesType = (typeof ROUTES)[keyof typeof ROUTES];

export type PathParams = {
    [ROUTES.PROJECTS]: {
        PROJECT: string;
    };
};
