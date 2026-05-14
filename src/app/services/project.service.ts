import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private baseUrl = 'https://taskmanagerbackend-production-87e9.up.railway.app/projects';

  constructor(private http: HttpClient) {}

  getProjects() {
    return this.http.get(this.baseUrl);
  }

  createProject(project: any) {
    return this.http.post(this.baseUrl, project);
  }
}
