import { Component } from '@angular/core';
import { profile } from '../../content/profile';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
})
export class About {
  readonly profile = profile;
}
