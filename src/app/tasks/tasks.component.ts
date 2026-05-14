import { Component, OnInit } from '@angular/core';
import { TaskService } from '../services/task.service';
import { ProjectService } from '../services/project.service';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.component.html'
})
export class TasksComponent implements OnInit {

  tasks: any[] = [];
  projects: any[] = [];
  users: any[] = [];

  // Check if user is an admin
  isAdmin: boolean = localStorage.getItem('role') === 'ADMIN';

  taskData = {
    title: '',
    description: '',
    dueDate: '',
    project: { id: null },
    assignedTo: { id: null } // NEW: assignee mapping
  };

  constructor(
    private taskService: TaskService,
    private projectService: ProjectService,
    private http: HttpClient // Inject HttpClient directly for quick user fetch
  ) {}

  ngOnInit(): void {
    this.loadTasks();

    // Only load projects and users if the user is an admin (since only admins create tasks)
    if (this.isAdmin) {
      this.loadProjects();
      this.loadUsers();
    }
  }

  loadTasks() {
    this.taskService.getTasks().subscribe((res: any) => {
      this.tasks = res;
    });
  }

  loadProjects() {
    this.projectService.getProjects().subscribe((res: any) => {
      this.projects = res;
    });
  }

  loadUsers() {
    this.http.get('https://taskmanagerbackend-production-87e9.up.railway.app/users').subscribe((res: any) => {
    this.users = res.filter((user: any) => user.role === 'MEMBER');
    });
  }

  createTask() {
    if (!this.taskData.project.id || !this.taskData.assignedTo.id) {
      alert("Please select both a Project and an Assignee");
      return;
    }

    this.taskService.createTask(this.taskData).subscribe(() => {
      alert('Task Created');
      this.loadTasks();
      // Reset form
      this.taskData = { title: '', description: '', dueDate: '', project: { id: null }, assignedTo: { id: null } };
    });
  }

  updateStatus(taskId: number, status: string) {
    this.taskService.updateTaskStatus(taskId, status).subscribe(() => {
      this.loadTasks();
    });
  }

  isOverdue(dueDate: string, status: string): boolean {
    if (!dueDate || status === 'DONE') return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const taskDate = new Date(dueDate);
    return taskDate < today;
  }
}
