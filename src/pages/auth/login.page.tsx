import { Controller, useForm } from 'react-hook-form';

import { useLogin } from '@/feature/auth';
import type { LoginData } from '@/shared/api';
import { Button, Form, FormItem, Input, Spin } from '@/shared/ui';

const LoginPage = () => {
    const { login, isLoading, error } = useLogin();

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginData>({
        defaultValues: { email: '', password: '' },
    });

    return (
        <div className="min-h-screen flex flex-col justify-center items-center">
            <h1 className="mb-8 text-3xl font-semibold text-center text-gray-900">
                Вход в профиль
            </h1>
            <div className="w-full max-w-sm p-8 rounded">
                <Form
                    layout="vertical"
                    onFinish={handleSubmit((data) => login(data))}
                >
                    <FormItem
                        label="Введите email"
                        validateStatus={errors.email ? 'error' : ''}
                        help={errors.email?.message}
                        className="mb-4"
                    >
                        <Controller
                            name="email"
                            control={control}
                            rules={{
                                required: 'Пожалуйста введите email',
                                pattern: {
                                    value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
                                    message: 'Некорректный email',
                                },
                            }}
                            render={({ field }) => (
                                <Input
                                    {...field}
                                    placeholder="test@test.ru"
                                    autoComplete="email"
                                />
                            )}
                        />
                    </FormItem>
                    <FormItem
                        label="Введите пароль"
                        validateStatus={errors.password ? 'error' : ''}
                        help={errors.password?.message}
                        className="mb-4"
                    >
                        <Controller
                            name="password"
                            control={control}
                            rules={{ required: 'Пожалуйста введите пароль' }}
                            render={({ field }) => (
                                <Input.Password
                                    {...field}
                                    placeholder="Пароль"
                                    autoComplete="current-password"
                                />
                            )}
                        />
                    </FormItem>
                    {error && (
                        <div className="text-red-500 text-sm mb-2">{error}</div>
                    )}
                    <FormItem className="mb-0">
                        <Button
                            type="primary"
                            htmlType="submit"
                            className="w-full"
                            disabled={isLoading}
                        >
                            {isLoading ? <Spin size="small" /> : 'Войти'}
                        </Button>
                    </FormItem>
                </Form>
            </div>
        </div>
    );
};

export const Component = LoginPage;
