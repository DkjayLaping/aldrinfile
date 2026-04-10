import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes) // ✅ provides ActivatedRoute, Router, RouterLink, RouterOutlet
  ]
}).catch(err => console.error(err));