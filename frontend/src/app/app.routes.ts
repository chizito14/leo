import { Routes } from '@angular/router';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { BalizasPageComponent } from './pages/balizas-page/balizas-page.component';
import { HikersPageComponent } from './pages/hikers-page/hikers-page.component';
import { AlertsPageComponent } from './pages/alerts-page/alerts-page.component';
import { DashboardPageComponent } from './pages/dashboard-page/dashboard-page.component';

export const routes: Routes = [
    {
        path: '',
        component: LoginPageComponent,
    },
    {
        path: 'home',
        component: HomePageComponent,
        children: [
            {
                path: '',
                component: BalizasPageComponent
            },
            {
                path: 'hikers',
                component: HikersPageComponent
            },
            {
                path: 'alerts',
                component: AlertsPageComponent
            },
            {
                path: 'dashboard',
                component: DashboardPageComponent
            },
            
        ]
    },

];
