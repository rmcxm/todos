# Todo List Application - Angular & Spring Boot

A full-stack Todo List application with an Angular frontend and Spring Boot backend.

## Project Overview

This project consists of two main parts:
- **Backend**: RESTful API built with Spring Boot
- **Frontend**: Modern UI built with Angular 17

## Quick Start

### Prerequisites
- Java 17+
- Maven 3.6+
- Node.js 18+
- npm 9+

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies and build:
```bash
mvn clean install
```

3. Run the application:
```bash
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`

### Frontend Setup

1. In a new terminal, navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:4200`

## Architecture

### Backend (Spring Boot)
- **Port**: 8080
- **Database**: H2 (in-memory)
- **Key Endpoints**:
  - `GET /api/todos` - Get all todos
  - `POST /api/todos` - Create a new todo
  - `PUT /api/todos/{id}` - Update a todo
  - `DELETE /api/todos/{id}` - Delete a todo

### Frontend (Angular)
- **Port**: 4200
- **Framework**: Angular 17
- **State Management**: Component-based with services
- **HTTP Client**: Angular HttpClient with RxJS

## Features

✅ Create new todos with title and description
✅ Mark todos as complete/incomplete
✅ Edit existing todos
✅ Delete todos
✅ Responsive design for mobile and desktop
✅ Real-time updates
✅ Clean and intuitive UI

## File Structure

```
todos/
├── backend/
│   ├── src/main/java/com/todoapp/
│   │   ├── TodoApplication.java
│   │   ├── controller/TodoController.java
│   │   ├── model/Todo.java
│   │   └── repository/TodoRepository.java
│   ├── src/main/resources/application.properties
│   ├── pom.xml
│   └── README.md
├── frontend/
│   ├── src/app/
│   │   ├── app.component.ts
│   │   ├── components/todo-list/
│   │   ├── models/todo.model.ts
│   │   └── services/todo.service.ts
│   ├── package.json
│   ├── angular.json
│   └── README.md
└── README.md (this file)
```

## Database Schema

The H2 database automatically creates the following table:

```sql
CREATE TABLE todos (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description VARCHAR(255),
  completed BOOLEAN NOT NULL
);
```

## Development Workflow

1. Make changes to the frontend (Angular) - it hot-reloads automatically
2. Make changes to the backend (Spring Boot) - restart `mvn spring-boot:run`
3. Check browser DevTools and VS Code terminal for any errors

## Troubleshooting

### Port Already in Use
- Backend: Change `server.port` in `backend/src/main/resources/application.properties`
- Frontend: Run `npm start -- --port 4201` to use a different port

### CORS Errors
- Ensure the backend's CORS configuration allows `http://localhost:4200`
- Check that both servers are running

### Database Errors
- H2 database resets on restart (it's in-memory)
- Check the schema is created correctly
- Access H2 console at `http://localhost:8080/h2-console`

## Next Steps

- Add user authentication
- Implement due dates for todos
- Add categories/tags
- Implement todo priority levels
- Add data persistence with a real database (PostgreSQL, MySQL)
- Deploy to a cloud platform (Heroku, AWS, etc.)

## License

MIT License - Feel free to use this project as a template for your own applications.

## Support

For questions or issues:
1. Check the individual README files in `backend/` and `frontend/`
2. Review the source code comments
3. Check the console logs for error messages
