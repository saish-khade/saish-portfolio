import { Component, DOCUMENT, inject } from '@angular/core';
import { profile } from '../../content/profile';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
})
export class Footer {
  private readonly document = inject(DOCUMENT);
  readonly year = new Date().getFullYear();
  readonly profile = profile;

  backToTop(event: MouseEvent): void {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const header = this.document.getElementById('header');
    header?.focus({ preventScroll: true });
  }
}
