import { ROUTES } from '@/shared/model/routes';
import { type MenuProps } from '@/shared/ui';

export const DEFAULT_MENU_ITEMS: MenuProps['items'] = [
    {
        key: ROUTES.PROJECTS,
        label: 'Мои проекты',
    },
];

export const ADMIN_DEFAULT_MENU_ITEMS: MenuProps['items'] = [
    {
        key: ROUTES.PROJECTS,
        label: 'Мои проекты',
    },
    {
        key: ROUTES.ADMIN,
        label: 'Admin',
    },
];
