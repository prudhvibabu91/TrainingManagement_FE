import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// ✅ Import the login component
import { LoginComponent } from './features/auth/login/login';

const routes: Routes = [
  { path: 'login', component: LoginComponent },  // login page
  { path: '', redirectTo: '/login', pathMatch: 'full' } // default redirect
];

@NgModule({
  imports: [RouterModule.forRoot(routes)], // register routes
  exports: [RouterModule]
})
export class AppRoutingModule {}
