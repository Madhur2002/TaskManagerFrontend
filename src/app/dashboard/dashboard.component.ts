import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {

  stats: any;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {

    this.http.get('https://taskmanagerbackend-production-87e9.up.railway.app/dashboard')
      .subscribe(res => {
        this.stats = res;
      });
  }
}
