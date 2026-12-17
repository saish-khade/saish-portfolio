import { Component } from '@angular/core';
import { experience } from '../../content/experience';
import { profile } from '../../content/profile';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  readonly experience = experience;
  readonly profile = profile;
}
