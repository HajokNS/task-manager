import React from 'react';
import { BrowserRouter, Routes, Route, Navigate  } from 'react-router-dom';

import AppLayout from '../layouts/app-layout.tsx';

import Dashboard from '../pages/DashboardPage/dashboard.tsx';
import Tasks from '../pages/TasksPage/tasks.tsx';
import Profile from '../pages/ProfilePage/profile.tsx';

import Authorization from '../pages/AuthorizationPage/authorization.tsx';
import Registration from '../pages/RegistrationPage/registration.tsx';

const Calendar = () => <div className="p-8"><h1>Календар (Calendar)</h1><p>Тут буде ваш календар подій.</p></div>;
const Settings = () => <div className="p-8"><h1>Налаштування (Settings)</h1><p>Тут будуть налаштування користувача.</p></div>;
const FAQ = () => <div className="p-8"><h1>FAQ</h1><p>Часто задавані питання та відповіді.</p></div>;
const NotFound = () => <div className="p-8"><h1>404</h1><p>Сторінку не знайдено.</p></div>;


export const AppRoutes: React.FC = () => {
    return (
        <BrowserRouter>
            <Routes> 

                <Route path="/authorization" element={<Authorization />} />
                <Route path="/registration" element={<Registration />} />

                <Route path="/" element={<Navigate to="/authorization" replace />} />

                <Route path="/" element={<AppLayout />}>
                    <Route index element={<Dashboard />} /> 
                    
                    <Route path="tasks" element={<Tasks />} />
                    <Route path="calendar" element={<Calendar />} />
                    <Route path="settings" element={<Settings />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="faq" element={<FAQ />} />

                    <Route path="logout" element={<div>Вихід...</div>} />

                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};
