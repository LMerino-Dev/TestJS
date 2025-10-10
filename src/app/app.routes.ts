import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { ObservablesComponent } from './features/observables/observables.component';
import { DecoratorsTestComponent } from './features/decorators-test/decorators-test.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
  },
  {
    path: 'observables',
    component: ObservablesComponent,
  },
  {
    path: 'decorators-test',
    component: DecoratorsTestComponent,
  },
];
