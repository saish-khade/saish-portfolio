import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../content/models';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.css',
})
export class ProjectDetail {
  // The router binds the matching entry from route data to this required input.
  readonly project = input.required<Project>();
}
