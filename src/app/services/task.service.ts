import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private baseUrl = 'https://taskmanagerbackend-production-87e9.up.railway.app/tasks';

  constructor(private http: HttpClient) {}

  getTasks() {
    return this.http.get(this.baseUrl);
  }

  createTask(task: any) {
    return this.http.post(this.baseUrl, task);
  }

  // FIXED: Added method to update status
  updateTaskStatus(id: number, status: string) {
    return this.http.put(`${this.baseUrl}/${id}/status?status=${status}`, {});
  }
}
