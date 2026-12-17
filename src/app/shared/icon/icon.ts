import { Component, input } from '@angular/core';

export type IconName = 'pin' | 'mail' | 'menu' | 'close' | 'layers' | 'code' | 'server' | 'tool' | 'book' | 'grid' | 'sun' | 'moon';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.html',
  styles: [':host { display: inline-flex; flex-shrink: 0; } svg { width: 1.15em; height: 1.15em; }'],
})
export class Icon {
  readonly name = input.required<IconName>();
}
