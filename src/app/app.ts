import { Component, ElementRef, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './sections/header/header';
import { Footer } from './sections/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
})
export class App {
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');
  private hasLoadedPage = false;

  focusNewPage(): void {
    // Preserve initial browser focus. Announce later page changes to keyboard users.
    if (this.hasLoadedPage) {
      this.main().nativeElement.focus({ preventScroll: true });
    }
    this.hasLoadedPage = true;
  }
}
