# Task API Demo

A simple task management REST API built with Express + TypeScript.  
This is a **demo project** for the AI-Powered Development workshop.

## Quick Start

```bash
npm install
npm test        # Run tests (some will FAIL — that's intentional!)
npm run dev     # Start development server on :3000
```

## Project Structure

```
src/
├── index.ts    # Express app, routes, auth middleware
├── types.ts    # TypeScript interfaces (Task, User, AuthToken)
├── auth.ts     # Login, token validation, logout
├── tasks.ts    # CRUD operations for tasks
└── utils.ts    # Utility helpers (formatDate, slugify, etc.)
tests/
├── utils.test.ts
├── auth.test.ts
└── tasks.test.ts
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/login` | Login (body: `{ "username": "alice" }`) |
| POST | `/api/logout` | Logout (header: `Authorization: Bearer <token>`) |
| GET | `/api/tasks` | List all tasks (query: `?status=todo`) |
| GET | `/api/tasks/:id` | Get a task by ID |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id/status` | Update task status |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/health` | Health check |

## ⚠️ Known Issues

### Issue #1: `formatDate` crashes on missing input
**File:** `src/utils.ts`  
**Symptom:** Calling `formatDate(undefined)` throws `TypeError: Cannot read properties of undefined`.  
The function doesn't validate its input before constructing a Date.

### Issue #2: `validateToken` crashes on invalid tokens
**File:** `src/auth.ts`  
**Symptom:** Passing an empty string or non-existent token to `validateToken()` throws `TypeError: Cannot read properties of undefined (reading 'expiresAt')`.  
The function accesses the token object without checking if `tokens.get()` returned `undefined`.

### Issue #3: `deleteTask` doesn't actually delete anything
**File:** `src/tasks.ts`  
**Symptom:** After calling `deleteTask(id)`, the task is still present in the store. `Array.filter()` returns a new array but the result is never reassigned to the `tasks` variable.

## Test Users

| Username | Role |
|----------|------|
| alice | admin |
| bob | member |
