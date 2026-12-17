import { Component, ElementRef, HostListener, signal, viewChild, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { navigation, profile } from '../../content/profile';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-header',
  imports: [Icon, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit, OnDestroy {
  readonly profile = profile;
  readonly links = navigation;

  // Signals for mobile menu state, theme state, and scroll-spy active section anchor
  readonly open = signal(false);
  readonly isDark = signal(true);
  readonly activeAnchor = signal<string>('');

  private readonly toggle = viewChild.required<ElementRef<HTMLButtonElement>>('toggle');
  private observer?: IntersectionObserver;

  // ngOnInit lifecycle hook: runs when component initializes
  ngOnInit(): void {
    // Sync initial theme state from DOM attribute set by index.html script
    const currentTheme = document.documentElement.getAttribute('data-theme');
    this.isDark.set(currentTheme !== 'light');

    // Scroll-Spy using IntersectionObserver: tracks which section is in viewport (down & reverse)
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      const options = {
        root: null,
        rootMargin: '-20% 0px -40% 0px',
        threshold: 0.1
      };

      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.activeAnchor.set(entry.target.id);
          }
        });
      }, options);

      // Observe each section element on the page
      setTimeout(() => {
        for (const link of this.links) {
          const el = document.getElementById(link.anchor);
          if (el && this.observer) {
            this.observer.observe(el);
          }
        }
      }, 300);
    }
  }

  // ngOnDestroy lifecycle hook: cleanup observer to prevent memory leaks
  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  // Toggle between dark and light themes, update DOM attribute, and persist in localStorage
  toggleTheme(): void {
    const nextDark = !this.isDark();
    this.isDark.set(nextDark);
    const themeName = nextDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', themeName);
    try {
      localStorage.setItem('theme', themeName);
    } catch (e) {}
  }

  // Close mobile menu when ESC key is pressed
  @HostListener('document:keydown.escape')
  dismissMenu(): void {
    if (this.open()) {
      this.open.set(false);
      this.toggle().nativeElement.focus();
    }
  }
}
