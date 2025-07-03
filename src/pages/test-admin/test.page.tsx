import { useAuthStore } from '@/feature/auth';
import { Button } from '@/shared/ui';

// TODO: Удалить, когда будет готов бэк
const TestPage = () => {
    const { user, role, isAuthenticated, isLoading, login, logout } =
        useAuthStore();

    const handleTestLogin = () => {
        login(
            {
                id: 123,
                name: 'Админ',
                email: 'admin@admin.ru',
                role: 'admin',
            },
            'dskfdsfhRH32FDSK',
        );
    };

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-4">Домашняя страница</h1>

            <div className="bg-gray-100 p-4 rounded mb-4">
                <h2 className="font-semibold mb-2">Состояние авторизации:</h2>
                <p>
                    <strong>isAuthenticated:</strong>{' '}
                    {isAuthenticated ? 'true' : 'false'}
                </p>
                <p>
                    <strong>isLoading:</strong> {isLoading ? 'true' : 'false'}
                </p>
                <p>
                    <strong>role:</strong> {role}
                </p>
                <p>
                    <strong>user:</strong>{' '}
                    {user ? JSON.stringify(user, null, 2) : 'null'}
                </p>
                <p>
                    <strong>token:</strong>{' '}
                    {localStorage.getItem('access_token') || 'null'}
                </p>
            </div>

            <div className="space-x-4 mb-4">
                <Button onClick={handleTestLogin} disabled={isAuthenticated}>
                    Тест логин (Админ)
                </Button>
                <Button onClick={logout} disabled={!isAuthenticated}>
                    Выйти
                </Button>
            </div>
        </div>
    );
};

export const Component = TestPage;
