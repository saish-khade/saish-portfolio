import { Component } from '@angular/core';
import { profile } from '../../content/profile';

@Component({
  selector: 'app-education',
  templateUrl: './education.html',
  styleUrl: './education.css',
})
export class Education {
  readonly education = profile.education;
}
