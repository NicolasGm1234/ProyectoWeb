import { Routes } from '@angular/router';

export const routes: Routes = [
        {
            path: 'login',
            loadComponent: () =>
                import('./features/auth/pages/login/login').then((component)=> component.Login),
        },

        {
            path: 'register',
            loadComponent: () =>
            import('./features/auth/pages/register/register').then(
                (component) => component.Register),
        },
        {
            path: 'forgot-password',
            loadComponent: () =>
            import('./features/auth/pages/forgot-password/forgot-password').then(
                (component) => component.ForgotPassword),
        },
        {
            path: 'home',
            loadComponent: () =>
            import('./features/home/pages/home/home').then(
                (component) => component.Home),
        },
        {
            path: '',
            pathMatch: 'full',
            redirectTo: 'login',
        },
        {
            path: '**',
            redirectTo: 'login',
        },
    ];

