import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing';
import { HomeComponent } from './pages/home/home';
import { AboutComponent } from './pages/about/about';
import { ContactFormComponent } from './pages/contact/contact';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { Agents } from './pages/agents/agents';
import { SignupComponent } from './pages/signup/signup';

// ✅ FIXED IMPORTS
import { Unit1Component } from './pages/unit1/unit1';
import { Unit2Component } from './pages/unit2/unit2';
import { Unit3Component } from './pages/unit3/unit3';
import { Unit4Component } from './pages/unit4/unit4';
import { Unit5Component } from './pages/unit5/unit5';
import { PropertiesComponent } from './pages/properties/properties';


export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'home', component: HomeComponent },
  { path: '', component: LoginComponent },
  { path: 'signup', component: SignupComponent },

  // ✅ PROPERTIES GROUP
  {
    path: 'properties',
    component: PropertiesComponent,
    children: [
      { path: 'unit1', component: Unit1Component },
      { path: 'unit2', component: Unit2Component },
      { path: 'unit3', component: Unit3Component },
      { path: 'unit4', component: Unit4Component },
      { path: 'unit5', component: Unit5Component }
    ]
  },

  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactFormComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {path:'agent', component: Agents},
  { path: '**', redirectTo: '' }
];