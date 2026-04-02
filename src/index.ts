import express, { Request, Response } from "express";
import { createTask, deleteTask, getTaskById, getTasks, updateTaskStatus } from "./tasks";
import { login, validateToken, logout } from "./auth";

const app = express();
app.use(express.json());

// ---------- Auth Routes ----------

app.post("/api/login", (req: Request, res: Response) => {
  const { username } = req.body;
  const token = login(username);
  if (!token) {
    return res.status(401).json({ error: "Invalid username" });
  }
  res.json({ token });
});

app.post("/api/logout", (req: Request, res: Response) => {
  const token = req.headers.authorization?.replace("Bearer ", "") ?? "";
  logout(token);
  res.json({ message: "Logged out" });
});

// ---------- Auth Middleware ----------

function authMiddleware(req: Request, res: Response, next: Function) {
  const token = req.headers.authorization?.replace("Bearer ", "") ?? "";
  const result = validateToken(token);
  if (!result.valid) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  (req as any).userId = result.userId;
  (req as any).role = result.role;
  next();
}

// ---------- Task Routes ----------

app.get("/api/tasks", authMiddleware, (req: Request, res: Response) => {
  const status = req.query.status as string | undefined;
  res.json(getTasks(status));
});

app.get("/api/tasks/:id", authMiddleware, (req: Request, res: Response) => {
  const task = getTaskById(req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

app.post("/api/tasks", authMiddleware, (req: Request, res: Response) => {
  const { title, description, priority, assignee } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });
  const task = createTask(title, description ?? "", priority, assignee);
  res.status(201).json(task);
});

app.patch("/api/tasks/:id/status", authMiddleware, (req: Request, res: Response) => {
  const { status } = req.body;
  const task = updateTaskStatus(req.params.id, status);
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

app.delete("/api/tasks/:id", authMiddleware, (req: Request, res: Response) => {
  const deleted = deleteTask(req.params.id);
  if (!deleted) return res.status(404).json({ error: "Task not found or already deleted" });
  res.json({ message: "Task deleted" });
});

// ---------- Health ----------

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => {
  console.log(`Task API running on http://localhost:${PORT}`);
});

export default app;
