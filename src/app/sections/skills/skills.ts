import { Component } from '@angular/core';
import { skillGroups } from '../../content/skills';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-skills',
  imports: [Icon],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  readonly groups = skillGroups;
}
