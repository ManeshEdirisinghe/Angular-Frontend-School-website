import { Routes } from '@angular/router';
import { Home } from './page/home/home';
import { About } from './page/about/about';
import { News } from './page/news/news';
import { Gallery } from './page/gallery/gallery';
import { Academics } from './page/academics/academics';
import { Contact } from './page/contact/contact';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'home', redirectTo: '', pathMatch: 'full' },
    { path: 'about', component: About },
    { path: 'news', component: News },
    { path: 'gallery', component: Gallery },
    { path: 'academics', component: Academics },
    { path: 'contact', component: Contact },
    { path: '**', redirectTo: '' }
];
