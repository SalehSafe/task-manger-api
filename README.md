# Task Manager API

A simple, lightweight task management application with a REST API backend and interactive web interface.

## About This Project

This is a full-stack task manager that lets you create, update, mark complete, and delete tasks. It features a clean web interface connected to a Node.js/Express backend that stores data in a JSON file.

## Features

✅ **Create Tasks** - Add new tasks with title and description  
✅ **View All Tasks** - See all your tasks in one place  
✅ **Mark Complete** - Toggle task completion status  
✅ **Delete Tasks** - Remove tasks you no longer need  
✅ **Web Interface** - Beautiful, user-friendly dashboard  
✅ **REST API** - Use the API endpoints directly if needed  

## Project Structure

```
task-manager-api/
├── data/
│   └── tasks.json              # Task data storage
├── public/
│   └── index.html              # Web interface
├── src/
│   ├── controllers/
│   │   └── taskController.js   # Business logic
│   ├── routes/
│   │   └── taskRoutes.js       # API routes
│   ├── utils/
│   │   └── fileHandler.js      # File operations
│   ├── app.js                  # Express app config
│   └── server.js               # Server entry point
├── package.json
└── README.md
```

## Getting Started

### Requirements
- Node.js (v14+)
- npm

### Installation

1. **Clone or download this project**

2. **Install dependencies:**
```bash
npm install
```

3. **Start the server:**
```bash
npm start
```

4. **Open your browser:**
Go to `http://localhost:3000`

That's it! You're ready to manage your tasks.

### Development Mode

For development with auto-reload:
```bash
npm run dev
```

This uses nodemon to automatically restart the server when you make changes.

## API Endpoints

If you prefer using the API directly:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a single task |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Example: Create a Task
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries",
    "description": "Milk, eggs, and bread"
  }'
```

## Configuration

The server runs on port `3000` by default. To change it, create a `.env` file:

```
PORT=5000
NODE_ENV=development
```

## Technologies Used

- **Express.js** - Web framework
- **Node.js** - Runtime environment
- **CORS** - Cross-origin requests
- **Dotenv** - Environment variables
- **Nodemon** - Development tool

## License

ISC
