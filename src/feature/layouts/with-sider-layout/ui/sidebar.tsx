import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { type UserRole, UserRoles } from '@/shared/api';
import { ROUTES, type RoutesType } from '@/shared/model/routes';
import { Menu, type MenuProps, Sider } from '@/shared/ui';

import { ADMIN_DEFAULT_MENU_ITEMS, DEFAULT_MENU_ITEMS } from '../lib/config';

type SidebarProps = {
    role?: UserRole;
    collapsed: boolean;
    onCollapse: (collapsed: boolean) => void;
};

export const Sidebar = ({ role, collapsed, onCollapse }: SidebarProps) => {
    const navigate = useNavigate();
    const location = useLocation();

    const currentPath = location.pathname;
    const selectedKey =
        Object.values(ROUTES).find(
            (route) => route !== ROUTES.HOME && currentPath.startsWith(route),
        ) || ROUTES.PROJECTS;

    const [selectedKeys, setSelectedKeys] = useState<RoutesType[]>([
        selectedKey,
    ]);

    const menuItems =
        role === UserRoles.ADMIN
            ? ADMIN_DEFAULT_MENU_ITEMS
            : DEFAULT_MENU_ITEMS;

    const handleClickItem: MenuProps['onClick'] = ({ key }) => {
        navigate(key);
        setSelectedKeys([key as RoutesType]);
    };

    return (
        <Sider
            width={250}
            theme="light"
            className="min-h-screen border-r border-gray-100"
            breakpoint="lg"
            collapsedWidth="0"
            collapsible
            collapsed={collapsed}
            onCollapse={onCollapse}
        >
            <div className="h-16 ml-6 p-4 flex items-center">
                <h2 className="font-semibold text-lg">SmartTalkers</h2>
            </div>
            <Menu
                mode="inline"
                defaultSelectedKeys={selectedKeys}
                selectedKeys={selectedKeys}
                items={menuItems}
                onClick={handleClickItem}
            />
        </Sider>
    );
};
