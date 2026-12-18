<div align="center">

# Event Ticket Booking System

**A production-grade, highly scalable, and secure full-stack application inspired by BookMyShow.**

[![Java](https://img.shields.io/badge/Java-21-orange.svg?style=for-the-badge&logo=openjdk&logoColor=white)](https://openjdk.org/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.2.0-green.svg?style=for-the-badge&logo=spring&logoColor=white)](https://spring.io/)
[![React](https://img.shields.io/badge/React-19-blue.svg?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue.svg?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Enabled-blue.svg?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)

</div>

---

## Project Overview

The **Event Ticket Booking System** is a robust, end-to-end platform designed to handle the complexities of event management and ticket reservations. Built with a focus on **Clean Architecture**, **SOLID principles**, and **Test-Driven Development (TDD)**, this system provides a seamless experience for both Event Organizers (Admins) and Customers (Users).

### Key Highlights
- **Concurrency Handled:** Implemented Pessimistic Locking to prevent race conditions and overbooking during high-traffic ticket purchases.
- **Secure by Default:** Stateless JWT-based authentication and role-based access control (RBAC).
- **Modern UI/UX:** A fully responsive, single-page application (SPA) styled with Tailwind CSS, offering a premium user journey.
- **Containerized Environment:** Fully Dockerized database setup for consistent development and deployment environments.

---
## System Architecture

The application follows a standard 3-tier architecture with a decoupled frontend and backend, communicating via RESTful APIs. The backend is built using layered architecture (Controller -> Service -> Repository) to ensure separation of concerns.

```mermaid
graph TD
    Client[React Frontend SPA] -->|HTTP/REST & JWT| API[Spring Boot API Gateway]
    
    subgraph Backend [Spring Boot Application]
        API --> Security[Spring Security & JWT Filter]
        Security --> Controller[REST Controllers]
        Controller --> Service[Service Layer / Business Logic]
        Service --> Repo[Spring Data JPA Repositories]
        Service -.-> |Pessimistic Locking| DB[(PostgreSQL Database)]
        Repo --> DB
    end

    subgraph Docker [Docker Environment]
        DB
    end

```
## Database Schema

The core domain consists of three primary entities:

- **User** – Stores user information and authentication details.
- **Event** – Stores event details, including name, venue, category, ticket price, and available seats.
- **Booking** – Stores ticket booking information and maintains references to both User and Event entities.

### Entity Relationships

- One User can have multiple Bookings (`One-to-Many`).
- One Event can have multiple Bookings (`One-to-Many`).
- Each Booking belongs to exactly one User and one Event (`Many-to-One`).

erDiagram
USERS {
Long id PK
String name
String email UK
String password
String role
LocalDateTime created_at
}

    EVENTS {
        Long id PK
        String event_code UK
        String name
        String venue
        String category
        LocalDateTime date_time
        BigDecimal ticket_price
        Integer total_seats
        Integer available_seats
        LocalDateTime created_at
    }

    BOOKINGS {
        Long id PK
        Long user_id FK
        Long event_id FK
        Integer tickets
        BigDecimal total_price
        LocalDateTime booking_time
        String status
    }

    USERS ||--o{ BOOKINGS : "makes"
    EVENTS ||--o{ BOOKINGS : "has"

## Technology Stack

### Backend
- **Core:** Java 21, Spring Boot 4.2.0
- **Security:** Spring Security, JWT (JJWT), BCrypt Password Encoding
- **Data Access:** Spring Data JPA, Hibernate, Pessimistic Locking for concurrency
- **Database:** PostgreSQL 16 (Dockerized)
- **Validation:** Hibernate Validator (Jakarta Validation)
- **API Documentation:** SpringDoc OpenAPI (Swagger UI)
- **Build Tool:** Maven

### Frontend
- **Core:** React 19, Vite
- **Styling:** Tailwind CSS (Custom BookMyShow-inspired theme)
- **Routing:** React Router DOM v6
- **HTTP Client:** Axios (with request interceptors for JWT)
- **State Management:** React Context API (Auth Context)

### DevOps & Tools
- **Containerization:** Docker, Docker Compose
- **Testing:** JUnit 5, Mockito, Postman (API Level)

---

## API Endpoints

All endpoints are prefixed with `/api`. Protected routes require a valid Bearer Token in the `Authorization` header.

### 1. Authentication (Public)

| Method | Endpoint | Description | Payload |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Register a new user | `{"name", "email", "password"}` |
| `POST` | `/auth/login` | Authenticate and get JWT | `{"email", "password"}` |

### 2. Event Management

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/events` | Get all upcoming events | Public |
| `GET` | `/events/search` | Search by name, venue, category, date, price | Public |
| `POST` | `/events` | Create a new event | **Admin** |
| `PUT` | `/events/{id}` | Update event details | **Admin** |
| `DELETE` | `/events/{id}` | Delete an event (Blocked if active bookings exist) | **Admin** |
| `POST` | `/events/{id}/add-seats` | Add seats to an existing event | **Admin** |

### 3. Booking Management

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/events/{id}/book` | Book tickets for an event | **User** |
| `GET` | `/bookings/me` | Get logged-in user's booking history | **User** |
| `POST` | `/bookings/{id}/cancel` | Cancel a booking and restore seats | **User** |

---

## Core Business Rules Implemented

1.  **Concurrency & Overselling Prevention:** Implemented **Pessimistic Write Locking** (`@Lock(LockModeType.PESSIMISTIC_WRITE)`) on the Event entity during the booking process. This prevents race conditions when multiple users try to book the last available seat simultaneously.
2.  **Security:** Passwords are encrypted using BCrypt. API endpoints are secured using stateless JWT tokens. Role-based access control (RBAC) ensures only Admins can modify events.
3.  **Data Integrity:** A strict check prevents the deletion of an event if there are `CONFIRMED` bookings associated with it. Seats are automatically restored to the pool upon successful cancellation.
4.  **Validation:** Extensive use of `@Valid`, `@NotNull`, `@Min`, and custom exceptions to ensure data integrity at the API layer.

---

## How to Run Locally

Follow these steps to set up and run the project on your local machine.

### Prerequisites
Ensure you have the following installed:
- **Java 21 (JDK)**
- **Node.js (v18 or higher)** & npm
- **Docker Desktop**

### Step 1: Start the Database
Open a terminal in the root directory and start the PostgreSQL container:
```bash
docker compose up -d
```
### Step 2: Start the Backend

Navigate to the `backend` directory and run the following commands:

```bash
cd backend
.\mvnw.cmd spring-boot:run
```
The Spring Boot API will start at:

`http://localhost:8080`

### **Step 3: Start the Frontend**

Open a new terminal, navigate to the `frontend` directory, install dependencies, and start the Vite development server:

```bash
cd frontend
npm install
npm run dev
```
### Default Credentials for Testing

- **Admin Account:** `admin@eventbooking.com` / `admin123`
- **User Account:** You can register a new user directly from the frontend UI.

## My AI Usage

In accordance with the assessment guidelines, I have utilized AI tools as a learning companion to enhance my understanding and development workflow. Here is a transparent breakdown of my AI usage:

### Tools Used
- **Gemini / DeepSeek:** Used primarily as an architectural sounding board, code reviewer, and debugging assistant.
- **ChatGPT (OpenAI):** Used for understanding standard practices and conceptual guidance.

### How I Used Them
1.  **Conceptual Understanding:** I used AI to discuss architectural approaches and best practices (e.g., understanding how to prevent race conditions using Pessimistic Locking).
2.  **Code Review & Debugging:** When I encountered complex errors (like the PostgreSQL timezone issue or Spring Security configuration errors), I used AI to explain the root cause and suggest fixes. I then manually implemented and tested these fixes.
3.  **Design Inspiration:** I asked AI for conceptual ideas on how to structure the Tailwind CSS classes to achieve a BookMyShow-inspired theme, but the actual implementation and integration were done by me.

### What I Did NOT Use AI For
- I did not use AI to generate entire files or boilerplate code.
- I did not copy-paste code directly from AI. All code in this repository was written by me, based on my own logic and understanding.
- I used AI strictly as a "virtual mentor" to review my thoughts, explain error logs, and guide me toward the correct industry standards.

### Reflection
Using AI as a guide helped me bridge the gap between theoretical knowledge and practical implementation. It acted as an excellent pair programmer for brainstorming and debugging, but the core architectural decisions, logic building, and final code writing were strictly human-driven. This approach ensured that I deeply understood every line of code I wrote, making the development process highly educational and authentic.

## Screenshots

### Home Page
![img.png](img.png)

### Event Booking
![img_1.png](img_1.png)

### Login Page
![img_2.png](img_2.png)

### Register Page
![img_3.png](img_3.png)

### My Bookings
![img_4.png](img_4.png)
---

---
<div align="center">
  <p>Built with dedication for the Incubyte TDD Assessment.</p>
</div>
