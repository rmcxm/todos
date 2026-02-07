# Todo List Frontend - Angular

A modern, responsive Todo List application built with Angular 17.

## Features
- Create, read, update, and delete todos
- Mark todos as complete/incomplete
- Edit todo titles and descriptions
- Responsive design for mobile and desktop
- Real-time updates with backend API

## Prerequisites
- Node.js 18+ and npm
- Angular CLI 17+

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Server
```bash
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any source files.

### Building for Production
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure
```
frontend/
├── src/
│   ├── app/
│   │   ├── app.component.ts (Root component)
│   │   ├── app.config.ts (Application configuration)
│   │   ├── app.routes.ts (Routing configuration)
│   │   ├── models/
│   │   │   └── todo.model.ts (Todo interface)
│   │   ├── services/
│   │   │   └── todo.service.ts (API service)
│   │   └── components/
│   │       └── todo-list/
│   │           ├── todo-list.component.ts (Main todo component)
│   │           ├── todo-list.component.html (Template)
│   │           └── todo-list.component.css (Styles)
│   ├── main.ts (Application entry point)
│   ├── index.html (HTML template)
│   └── styles.css (Global styles)
├── package.json (Dependencies)
├── angular.json (Angular CLI configuration)
└── tsconfig.json (TypeScript configuration)
```

## Key Components

### TodoService
Handles all HTTP requests to the backend API:
- `getTodos()` - Fetch all todos
- `getTodoById(id)` - Fetch a specific todo
- `createTodo(todo)` - Create a new todo
- `updateTodo(id, todo)` - Update an existing todo
- `deleteTodo(id)` - Delete a todo

### TodoListComponent
Main component that:
- Displays the list of todos
- Handles adding new todos
- Handles updating todo status and details
- Handles deleting todos
- Provides inline editing capability

## Backend Connection
The application connects to the Spring Boot backend at `http://localhost:8080/api/todos`

Make sure the backend is running before starting the frontend.

## Testing
```bash
npm test
```

## Development Tips
- Use Angular DevTools Chrome extension for debugging
- Check browser console for API errors
- Ensure CORS is properly configured on the backend
