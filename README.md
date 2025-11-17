# Project Management Tool

A collaborative project management tool similar to Trello or Asana, built with Node.js, Express, MongoDB, and React.

## Features

- User authentication and authorization
- Create and manage group projects
- Assign tasks to team members
- Comment and communicate within tasks
- Real-time updates using WebSockets
- Project boards with task cards
- Task status tracking (Todo, In Progress, Done)
- Task priority levels (Low, Medium, High)

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Socket.io for real-time updates
- bcryptjs for password hashing

### Frontend
- React
- Material-UI
- Axios for API calls
- Socket.io-client for real-time updates
- React Router for navigation

## Installation

1. Clone the repository
2. Install backend dependencies:
   ```
   cd project-management-tool/backend
   npm install
   ```
3. Install frontend dependencies:
   ```
   cd ../frontend
   npm install
   ```

## Setup

1. Make sure MongoDB is running on your system
2. Create a `.env` file in the backend directory with:
   ```
   MONGODB_URI=mongodb://localhost:27017/project-management
   JWT_SECRET=your_jwt_secret_here
   ```
3. Start the backend server:
   ```
   cd backend
   npm run dev
   ```
4. Start the frontend development server:
   ```
   cd frontend
   npm run dev
   ```

## Usage

1. Register a new account or login
2. Create a new project from the dashboard
3. Add tasks to your project board
4. Move tasks between columns (Todo, In Progress, Done)
5. Assign tasks to team members
6. Add comments to tasks for communication

## API Endpoints

### Authentication
- POST /api/auth/register - Register a new user
- POST /api/auth/login - Login user

### Projects
- GET /api/projects - Get user's projects
- POST /api/projects - Create a new project
- PUT /api/projects/:id/members - Add member to project

### Tasks
- GET /api/tasks/project/:projectId - Get tasks for a project
- POST /api/tasks - Create a new task
- PUT /api/tasks/:id - Update a task
- DELETE /api/tasks/:id - Delete a task

### Comments
- GET /api/comments/task/:taskId - Get comments for a task
- POST /api/comments - Create a new comment

## Real-time Features

The application uses Socket.io for real-time updates:
- Task updates are broadcasted to all project members
- Comments are instantly visible to all users viewing the task

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.
