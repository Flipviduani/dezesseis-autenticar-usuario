import { Routes } from '@angular/router';
import { AutenticarUsuario } from './components/pages/autenticar-usuario/autenticar-usuario';
import { CriarUsuario } from './components/pages/criar-usuario/criar-usuario';

export const routes: Routes = [
    {
        path: 'autenticar-usuario', //Rota de navegação
        component: AutenticarUsuario //Componente 
    },
    {
        path: 'criar-usuario', //Rota de navegação
        component: CriarUsuario //Component
    },
    {
        //Mapeamento da página/Rota inicial do projeto
        path: '', pathMatch: 'full',
        redirectTo: '/autenticar-usuario'
    }
];
