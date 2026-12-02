# Employee Management System

A basic full-stack web application for managing employee records using React, Spring Boot, REST API, JPA/Hibernate, and MySQL.

---

## Features

- Add new employees
- View all employees
- Update employee details
- Delete employees
- Basic form validation

---

## Technologies Used

- React — Frontend
- Java — Backend
- Spring Boot — REST API
- JPA / Hibernate — Database interaction
- MySQL — Database
- Git & GitHub — Version control

---

## Project Structure

    Employee Management System
    |
    |-- employee-management
    |   |-- Spring Boot Backend
    |
    |-- frontend
        |-- React Frontend

---

## Backend

The backend is developed using Java Spring Boot and provides REST APIs for employee CRUD operations.

### API Endpoints

- GET `/employees` — Get all employees
- POST `/employees` — Add an employee
- PUT `/employees/{id}` — Update an employee
- DELETE `/employees/{id}` — Delete an employee

---

## Frontend

The frontend is developed using React and provides a simple interface to:

- Add employees
- View employee records
- Edit employee details
- Delete employees

---

## Database

MySQL is used to store employee information.

Employee fields:

- ID
- Name
- Email
- Department
- Salary

---

## How to Run

### Backend

    cd employee-management/employee-management
    .\mvnw.cmd spring-boot:run

Backend runs on:

    http://localhost:8080

### Frontend

    cd frontend
    npm install
    npm run dev

Frontend runs on:

    http://localhost:5173

---

## Author

Aryan Rathore
