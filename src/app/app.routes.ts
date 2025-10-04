import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: '', loadChildren: () => import('./customer/customer.routes').then(m => m.customerRoute)}
];
