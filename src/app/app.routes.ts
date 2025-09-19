import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { ForgotpasswordComponent } from './forgotpassword/forgotpassword.component';

export const routes: Routes = [
    {path: "" ,pathMatch : "full", redirectTo: "signup"},
    {path: "login", component: LoginComponent},
    {path: "signup", component: SignupComponent},
    {path: "forgotpassword", component: ForgotpasswordComponent}
];
