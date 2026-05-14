import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectService } from '../services/project.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './projects.component.html'
})
export class ProjectsComponent implements OnInit {

  projects: any[] = [];
  projectData = { name: '', description: '' };

  // 🔥 Identify if user is ADMIN
  isAdmin: boolean = localStorage.getItem('role') === 'ADMIN';

  constructor(private projectService: ProjectService) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects() {
    this.projectService.getProjects().subscribe((res: any) => {
      this.projects = res;
    });
  }

  createProject() {
    this.projectService.createProject(this.projectData).subscribe(() => {
      alert('Project Created');
      this.loadProjects();
      this.projectData = { name: '', description: '' };
    });
  }
}
