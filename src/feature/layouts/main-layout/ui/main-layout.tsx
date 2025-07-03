import { Outlet } from 'react-router-dom';

export const RouteLoadingLayout = () => (
    <div className="h-screen flex items-center justify-center">
        <p>Loading application...</p>
    </div>
);

export const MainLayout = () => (
    <div className="h-full w-full">
        <main className="mx-auto my-0 max-w-screen-xl pt-10 px-2">
            <Outlet />
        </main>
    </div>
);
