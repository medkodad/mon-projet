import { Routes } from '@angular/router';
import { About }           from './about/about';
import { Home }            from './home/home';
import { header }          from './template/header';
import { Task }            from './task/task';
import { Courses }         from './courses/courses';
import { Articles }        from './articles/articles';
import { Catalogue }       from './catalogue/catalogue';
import { PanierComponent } from './panier/panier';

export const routes: Routes = [
  { path: '',          component: Home,            title: 'Accueil'   },
  { path: 'task',      component: Task,            title: 'Tâches'    },
  { path: 'about',     component: About,           title: 'À propos'  },
  { path: 'header',    component: header,          title: 'Header'    },
  { path: 'courses',   component: Courses,         title: 'Cours'     },
  { path: 'articles',  component: Articles,        title: 'Articles'  },
  { path: 'catalogue', component: Catalogue,       title: 'Catalogue' },
  { path: 'panier',    component: PanierComponent, title: 'Panier'    },
  { path: '**',        redirectTo: ''                                 },
];
