# Backend Developer Intern Assignment

A Full Stack Web Application built using **Node.js, Express.js, MySQL, React.js, JWT Authentication, and CRUD APIs**.

---

## Features

### Backend

* User Registration
* User Login
* Password Hashing using bcryptjs
* JWT Authentication
* Protected Routes
* CRUD APIs for Tasks
* MySQL Database Integration
* REST API Architecture

### Frontend

* Attractive Login Page
* Register Page
* Dashboard Page
* Add Task
* Delete Task
* Logout Feature
* Responsive UI

---

## Tech Stack

* Frontend: React.js
* Backend: Node.js
* Framework: Express.js
* Database: MySQL
* Authentication: JWT
* Styling: CSS3
* API Testing: Postman

---

## Project Folder Structure

```bash
project-folder/
│── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── app.js
│   └── package.json
│
│── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

---

# Installation & Setup

## 1. Clone Repository

```bash
git clone <your-github-repository-url>
cd project-folder
```

---

## 2. Backend Setup

```bash
cd backend
npm install
```

### Run Backend Server

```bash
npm start
```

Backend Server Runs On:

```bash
http://localhost:5000
```

---

## 3. Frontend Setup

Open new terminal:

```bash
cd frontend
npm install
npm start
```

Frontend Runs On:

```bash
http://localhost:3000
```

---

# Database Setup (MySQL)

Open MySQL and run:

```sql
CREATE DATABASE intern_project;

USE intern_project;

CREATE TABLE users(
id INT PRIMARY KEY AUTO_INCREMENT,
name VARCHAR(100),
email VARCHAR(100) UNIQUE,
password VARCHAR(255),
role VARCHAR(20)
);

CREATE TABLE tasks(
id INT PRIMARY KEY AUTO_INCREMENT,
title VARCHAR(255)
);
```

---

# Database Config

Open:

```bash
backend/config/db.js
```

Update your credentials:

```javascript
host: "localhost",
user: "root",
password: "",
database: "intern_project"
```

---

# API Endpoints

## Authentication APIs

### Register User

```http
POST /api/v1/auth/register
```

Body:

```json
{
  "name": "John",
  "email": "john@gmail.com",
  "password": "123456"
}
```

---

### Login User

```http
POST /api/v1/auth/login
```

Body:

```json
{
  "email": "john@gmail.com",
  "password": "123456"
}
```

---

## Task APIs

### Get Tasks

```http
GET /api/v1/tasks
```

Header:

```text
authorization: token
```

---

### Add Task

```http
POST /api/v1/tasks
```

Body:

```json
{
  "title": "Complete Project"
}
```

---

### Delete Task

```http
DELETE /api/v1/tasks/:id
```

---

# User Flow

1. Register New User
2. Login with Credentials
3. Token Stored in Browser
4. Redirect to Dashboard
5. Manage Tasks

---

# Future Improvements

* Update Task Feature
* Search Tasks
* Admin Dashboard
* Pagination
* Docker Deployment
* Swagger Documentation
* Redis Caching

---

# GitHub Push Commands

```bash
git init
git add .
git commit -m "Initial Commit"
git branch -M main
git remote add origin <repo-url>
git push -u origin main
```

---

# Author

Developed for Backend Developer Internship Assignment
Developed By 
    Dnyaneshwar Marathe.