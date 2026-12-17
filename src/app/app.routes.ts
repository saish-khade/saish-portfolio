import { Routes } from '@angular/router';
import { projects } from './content/projects';
import { Home } from './pages/home/home';
import { ProjectDetail } from './pages/project-detail/project-detail';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home, title: 'Saish Khade | Frontend Engineer' },
  // Each content entry gets a real URL and a title while sharing the same page.
  ...projects.map(project => ({
    path: 'projects/' + project.slug,
    component: ProjectDetail,
    title: project.title + ' | Saish Khade',
    data: { project },
  })),
  { path: '**', component: NotFound, title: 'Page not found | Saish Khade' },
];
