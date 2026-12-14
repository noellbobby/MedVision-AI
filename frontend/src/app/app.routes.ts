import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { Analyze } from './pages/analyze/analyze';
import { History } from './pages/history/history';
import { About } from './pages/about/about';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'analyze', component: Analyze },
    { path: 'history', component: History },
    { path: 'about', component: About },
    { path: '**', redirectTo: '' }
];