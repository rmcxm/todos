# Todo List Backend - Spring Boot

A RESTful API for managing todo items built with Spring Boot.

## Features
- Create, read, update, and delete todos
- Persistent storage with H2 database
- CORS enabled for frontend integration
- Simple and clean API endpoints

## Prerequisites
- Java 17+
- Maven 3.6+

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies and build:
```bash
mvn clean install
```

## Running the Application

```bash
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`

## API Endpoints

### Get all todos
```
GET /api/todos
```

### Get a specific todo
```
GET /api/todos/{id}
```

### Create a new todo
```
POST /api/todos
Content-Type: application/json

{
  "title": "Todo title",
  "description": "Optional description",
  "completed": false
}
```

### Update a todo
```
PUT /api/todos/{id}
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true
}
```

### Delete a todo
```
DELETE /api/todos/{id}
```

## Database
- Uses H2 in-memory database by default
- Access H2 console at: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:testdb`

## CORS Configuration
- Allows requests from `http://localhost:4200` (Angular development server)
- Methods: GET, POST, PUT, DELETE

## Project Structure
```
backend/
├── src/main/java/com/todoapp/
│   ├── TodoApplication.java (Main Spring Boot application)
│   ├── controller/
│   │   └── TodoController.java (REST endpoints)
│   ├── model/
│   │   └── Todo.java (Todo entity)
│   └── repository/
│       └── TodoRepository.java (Data access)
├── src/main/resources/
│   └── application.properties (Configuration)
└── pom.xml (Maven dependencies)
```
