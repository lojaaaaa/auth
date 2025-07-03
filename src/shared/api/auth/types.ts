import type { UserRoles } from './config';

export type UserRole = (typeof UserRoles)[keyof typeof UserRoles];

export type UserType = {
    id: number;
    name: string;
    email: string;
    role: UserRole;
};

export type LoginData = {
    email: string;
    password: string;
};

export type LoginResponse = { access_token: string; user: UserType };
