import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="section shell">
      <p class="eyebrow">404</p>
      <h1 class="mb-6 text-5xl">Page not found</h1>
      <a routerLink="/" fragment="projects" class="button">Browse selected work</a>
    </section>
  `,
})
export class NotFound {}
