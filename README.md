# Todo MERN App

Simple Todo CRUD application built with React, Node.js, Express, and MongoDB.
No authentication — the app is deliberately minimal.

## Structure

```
todo-mern/
├── backend/          # Express + Mongoose REST API
│   ├── config/        # DB connection
│   ├── controllers/    # Route handlers (business logic)
│   ├── middleware/     # Error handling
│   ├── models/         # Mongoose schemas
│   ├── routes/          # Express routers
│   └── server.js
└── frontend/         # React (Vite) SPA
    └── src/
        ├── api/         # fetch wrapper for backend calls
        ├── components/  # TodoForm, TodoList, TodoItem
        └── App.jsx
```

## API

| Method | Route              | Description         |
|--------|--------------------|----------------------|
| GET    | /api/todos         | List all todos       |
| GET    | /api/todos/:id     | Get one todo         |
| POST   | /api/todos         | Create a todo         |
| PUT    | /api/todos/:id     | Update a todo         |
| DELETE | /api/todos/:id     | Delete a todo         |
| GET    | /api/health        | Health check          |

## Prerequisites

- Node.js 18+
- A running MongoDB instance (local install, or a free cluster on MongoDB Atlas)

## Run the backend

```bash
cd backend
cp .env.example .env   # edit MONGO_URI if needed
npm install
npm run dev             # starts with nodemon, auto-restarts on changes
# or: npm start
```

The API runs at `http://localhost:5000`.

## Run the frontend

```bash
cd frontend
cp .env.example .env   # edit VITE_API_URL if the backend runs elsewhere
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Build the frontend for production

```bash
cd frontend
npm run build      # outputs static files to frontend/dist
npm run preview    # serve the production build locally to check it
```

`frontend/dist` is a set of static files you can host anywhere (any static
file server, S3 bucket, etc.) once you're ready to deploy.
