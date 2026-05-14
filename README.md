# 🚀 Task Manager - Full Stack Application

A robust Task Management System built with a modern tech stack, featuring user authentication, project organization, and real-time task tracking.

## 🌐 Live Demo
**Frontend:** [Insert your Railway Frontend URL here]  
**Backend API:** [Insert your Railway Backend URL here]

---

## 🛠 Tech Stack

### Frontend
* **Framework:** Angular 18+
* **Styling:** Bootstrap 5
* **State Management:** LocalStorage & JWT
* **Deployment:** Docker & Railway

### Backend
* **Framework:** Spring Boot 3.3.5
* **Security:** Spring Security & JWT (JSON Web Token)
* **Database:** MySQL
* **Build Tool:** Maven
* **Deployment:** Railway

---

## 📂 Project Structure & Repositories

This project is architected as a decoupled system:
1. **Frontend Repo:** [Link to this GitHub Repo]
2. **Backend Repo:** [Link to your Backend GitHub Repo]

---

## ✨ Key Features
* **Authentication:** Secure Login/Signup with role-based access (ADMIN/MEMBER).
* **Project Management:** Create and organize tasks under specific projects.
* **Task Assignment:** Admins can assign tasks to specific team members.
* **Status Tracking:** Update tasks to 'TODO', 'IN_PROGRESS', or 'DONE'.
* **Visual Indicators:** Overdue tasks are automatically highlighted based on due dates.

---

## ⚙️ Local Setup Instructions

### Prerequisites
* Node.js & Angular CLI
* Java 17+ & Maven
* MySQL Server

### Running Backend
1. Navigate to the backend folder.
2. Update `application.properties` with your MySQL credentials.
3. Run `mvn spring-boot:run`.

### Running Frontend
1. Navigate to the frontend folder.
2. Run `npm install`.
3. Update the `baseUrl` in services to `http://localhost:8080`.
4. Run `ng serve`.
