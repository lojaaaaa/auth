import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Layout } from 'antd';

import { useAuthStore } from '@/feature/auth';
import { Spin } from '@/shared/ui';

import { Sidebar } from './sidebar';

const { Content } = Layout;

export const WithSiderLayout = () => {
    const [collapsed, setCollapsed] = useState(false);

    const { role, isLoading } = useAuthStore();

    if (isLoading) {
        return <Spin />;
    }

    return (
        <Layout hasSider className="min-h-screen">
            <Sidebar
                role={role}
                collapsed={collapsed}
                onCollapse={setCollapsed}
            />

            <Layout>
                <Content className="p-6">
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
};
