import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

//import html ionic
import {provideHttpClient} from '@angular/common/http';

//import html icons
import {addIcons} from 'ionicons';
import {add, trash, create, eye} from 'ionicons/icons';
addIcons({add, trash, create, eye});


import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import {from} from 'rxjs';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideHttpClient(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
  ],
});
