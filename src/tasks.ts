import { Task } from "./types";
import { v4 as uuidv4 } from "uuid";
import { formatDate, priorityScore } from "./utils";

// In-memory task store
let tasks: Task[] = [];

/**
 * Get all tasks, optionally filtered by status.
 */
export function getTasks(status?: string): Task[] {
  if (status) {
    return tasks.filter((t) => t.status === status);
  }
  return [...tasks];
}

/**
 * Get a single task by ID.
 */
export function getTaskById(id: string): Task | undefined {
  return tasks.find((t) => t.id === id);
}

/**
 * Create a new task.
 */
export function createTask(
  title: string,
  description: string,
  priority: "low" | "medium" | "high" = "medium",
  assignee?: string
): Task {
  const now = new Date().toISOString();
  const task: Task = {
    id: uuidv4(),
    title,
    description,
    status: "todo",
    priority,
    createdAt: now,
    updatedAt: now,
    assignee,
  };
  tasks.push(task);
  return task;
}

/**
 * Update a task's status.
 */
export function updateTaskStatus(
  id: string,
  status: "todo" | "in-progress" | "done"
): Task | null {
  const task = tasks.find((t) => t.id === id);
  if (!task) return null;
  task.status = status;
  task.updatedAt = new Date().toISOString();
  return task;
}

/**
 * Delete a task by ID.
 *
 * BUG #3: `Array.filter()` returns a NEW array but does NOT mutate
 * the original. The result is never reassigned to `tasks`, so the
 * task is never actually removed from the store.
 */
export function deleteTask(id: string): boolean {
  const before = tasks.length;
  // ❌ filter() returns a new array — but we throw it away!
  tasks.filter((t) => t.id !== id);
  // This always returns false because tasks.length never changes
  return tasks.length < before;
}

/**
 * Get tasks sorted by priority (high → low).
 */
export function getTasksSortedByPriority(): Task[] {
  return [...tasks].sort(
    (a, b) => priorityScore(b.priority) - priorityScore(a.priority)
  );
}

/**
 * Get a formatted summary string for a task.
 */
export function getTaskSummary(id: string): string | null {
  const task = tasks.find((t) => t.id === id);
  if (!task) return null;
  const created = formatDate(task.createdAt);
  const updated = formatDate(task.updatedAt);
  return `[${task.priority.toUpperCase()}] ${task.title} (${task.status}) — created: ${created}, updated: ${updated}`;
}

/** Reset store (for testing) */
export function resetTasks(): void {
  tasks = [];
}
