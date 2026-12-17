import { Component, computed, signal } from '@angular/core';
import { projects } from '../../content/projects';
import { ProjectCard } from '../../shared/project-card/project-card';

@Component({
  selector: 'app-projects',
  imports: [ProjectCard],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  readonly allProjects = projects;

  // Angular Signals: reactive state containers
  // selectedTag tracks the currently selected technology filter chip
  readonly selectedTag = signal<string>('All');
  // searchQuery tracks what the user is typing into the search input
  readonly searchQuery = signal<string>('');

  // computed(): automatically re-runs whenever its dependencies (allProjects) change
  // Extracts all unique technology tags across all projects for filter chips
  readonly availableTags = computed(() => {
    const tagsSet = new Set<string>();
    for (const p of this.allProjects) {
      for (const t of p.tags) {
        tagsSet.add(t);
      }
    }
    return ['All', ...Array.from(tagsSet)];
  });

  // filteredProjects(): automatically re-runs when selectedTag or searchQuery changes
  // Filters projects based on both the selected tag and search query text
  readonly filteredProjects = computed(() => {
    const tag = this.selectedTag();
    const query = this.searchQuery().trim().toLowerCase();

    return this.allProjects.filter(p => {
      const matchesTag = tag === 'All' || p.tags.includes(tag);
      const matchesQuery = !query ||
        p.title.toLowerCase().includes(query) ||
        p.summary.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.tags.some(t => t.toLowerCase().includes(query));
      return matchesTag && matchesQuery;
    });
  });

  // Update selected tag signal when user clicks a filter chip
  selectTag(tag: string): void {
    this.selectedTag.set(tag);
  }

  // Update search query signal as user types in the search input
  updateSearch(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.searchQuery.set(val);
  }
}
