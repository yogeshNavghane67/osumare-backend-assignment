# Osumare Backend Assignment — Task Management RESTful API

A lightweight, RESTful Task Management API built with **Node.js** and **Express.js** using in-memory data storage. Developed as part of the Backend Development Assignment for **Osumare Marketing Solutions**.

## Features

- Full **CRUD** (Create, Read, Update, Delete) operations for managing tasks.
- **In-memory data store** (no external database required) for fast read/write operations.
- **Request validation** ensuring required fields (`title`, `description`) are present and properly formatted.
- **Centralized error handling** middleware for graceful handling of invalid routes, malformed JSON, and unexpected server errors.
- Standard **HTTP status codes** (`200`, `201`, `400`, `404`, `500`).

---

### 1. POST /tasks (`201 Created`)
<img width="1918" height="1017" alt="Screenshot 2026-12-03 185244" src="https://github.com/user-attachments/assets/3e6ea57f-30de-406e-b051-d911073f81b0" />

### 2. GET /tasks (`200 OK`)
<img width="1918" height="1017" alt="Screenshot 2026-12-03 185438" src="https://github.com/user-attachments/assets/14874a76-38a2-407d-8082-73246661c2d6" />

### 3. Validation Error (`400 Bad Request`)
<img width="1918" height="1012" alt="Screenshot 2026-12-03 185731" src="https://github.com/user-attachments/assets/1c216017-0eac-4678-9005-ecdd6deb90bb" />

### 4. DELETE /tasks/:id (`200 OK`)
<img width="1918" height="1021" alt="Screenshot 2026-12-03 185849" src="https://github.com/user-attachments/assets/46a70a5d-4d16-45c9-b1dc-af1badd7addf" />


## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Storage:** In-Memory JavaScript Array / Object

---
