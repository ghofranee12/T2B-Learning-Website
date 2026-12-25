import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { Formations } from './formations/formations';
import { Actualites } from './actualites/actualites';
import { APropos } from './a-propos/a-propos';
import { Contact } from './contact/contact';
import { Catalogue } from './catalogue/catalogue';
import { Detail } from './detail/detail';
import { Entreprise } from './entreprise/entreprise';
import { Admin } from './admin/admin';
import { NotFound } from './not-found/not-found';
import { MentionsLegales } from './mentions-legales/mentions-legales';

export const routes: Routes = [
  { path: '', component: Accueil },
  { path: 'formations', component: Formations },
  { path: 'catalogue', component: Catalogue },
  { path: 'catalogue/:id', component: Detail },
  { path: 'actualites', component: Actualites },
  { path: 'a-propos', component: APropos },
  { path: 'entreprise', component: Entreprise },
  { path: 'contact', component: Contact },
  { path: 'admin', component: Admin },
  { path: 'mentions-legales', component: MentionsLegales },
  { path: '**', component: NotFound }
];