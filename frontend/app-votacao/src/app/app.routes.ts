import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { authGuard } from './guards/auth.guard';
import { ChamadoDescricao } from './components/chamado-descricao/chamado-descricao';

export const routes: Routes = [
    {
        path: 'login',
        component: Login
    },
    {
        path: 'chamados',
        loadComponent: () => import('./components/chamados/chamados').then(m => m.Chamados),
        canActivate: [authGuard]
    },
    {
        path: 'chamado-descricao/:id',
        loadComponent: () => import('./components/chamado-descricao/chamado-descricao').then(m => m.ChamadoDescricao),
        canActivate: [authGuard]
    },
    {
        path: 'criar-chamado',
        loadComponent: () => import('./components/criar-chamado/criar-chamado').then(m => m.CriarChamado),
        canActivate: [authGuard]
    },
    {
        path: 'votos',
        loadComponent: () => import('./components/votos/votos').then(m => m.Votos),
        canActivate: [authGuard]
    },
    {
        path: '',
        redirectTo: '/chamados',
        pathMatch: 'full'
    },
    {
        path: '**',
        redirectTo: '/login'
    }
];