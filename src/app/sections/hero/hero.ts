import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile } from '../../content/profile';
import { experience } from '../../content/experience';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-hero',
  imports: [Icon, RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements OnInit, OnDestroy {
  readonly profile = profile;
  readonly metrics = experience.metrics;
  readonly devices = [
    { id: 'desktop', label: 'Desktop' },
    { id: 'tablet', label: 'Tablet' },
    { id: 'mobile', label: 'Mobile' },
  ] as const;
  readonly previewSize = signal<(typeof this.devices)[number]['id']>('desktop');

  // Track global website theme (light vs dark) to sync preview canvas and shell
  readonly isGlobalLight = signal(
    typeof document !== 'undefined' ? document.documentElement.getAttribute('data-theme') === 'light' : true
  );
  private observer?: MutationObserver;

  ngOnInit(): void {
    if (typeof document !== 'undefined') {
      const updateTheme = () => {
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        this.isGlobalLight.set(isLight);
      };
      updateTheme();

      // Watch for global theme changes on <html>
      this.observer = new MutationObserver(updateTheme);
      this.observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme']
      });
    }
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  get previewDescription(): string {
    const size = this.devices.find(device => device.id === this.previewSize())?.label ?? 'Desktop';
    const theme = this.isGlobalLight() ? 'light' : 'dark';
    return `${size} layout | ${theme} theme`;
  }
}
