import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  updateTaskStatus,
  getTasksSortedByPriority,
  getTaskSummary,
  resetTasks,
} from "../src/tasks";

beforeEach(() => {
  resetTasks();
});

describe("createTask", () => {
  it("creates a task with correct fields", () => {
    const task = createTask("Fix login", "The login page is broken", "high");
    expect(task.title).toBe("Fix login");
    expect(task.status).toBe("todo");
    expect(task.priority).toBe("high");
    expect(task.id).toBeDefined();
  });
});

describe("getTasks", () => {
  it("returns all tasks", () => {
    createTask("A", "desc");
    createTask("B", "desc");
    expect(getTasks()).toHaveLength(2);
  });

  it("filters by status", () => {
    const t = createTask("A", "desc");
    updateTaskStatus(t.id, "done");
    createTask("B", "desc");
    expect(getTasks("done")).toHaveLength(1);
    expect(getTasks("todo")).toHaveLength(1);
  });
});

describe("deleteTask", () => {
  // 🐛 This test EXPOSES Bug #3 — delete doesn't actually remove the task
  it("actually removes the task from the store", () => {
    const task = createTask("To delete", "will be removed");
    expect(getTasks()).toHaveLength(1);

    const result = deleteTask(task.id);
    expect(result).toBe(true); // ← Will fail: always returns false
    expect(getTasks()).toHaveLength(0); // ← Will fail: still has 1 task
  });

  it("returns false for non-existent task", () => {
    expect(deleteTask("non-existent-id")).toBe(false);
  });
});

describe("getTasksSortedByPriority", () => {
  it("sorts high > medium > low", () => {
    createTask("Low", "d", "low");
    createTask("High", "d", "high");
    createTask("Med", "d", "medium");
    const sorted = getTasksSortedByPriority();
    expect(sorted[0].priority).toBe("high");
    expect(sorted[1].priority).toBe("medium");
    expect(sorted[2].priority).toBe("low");
  });
});

describe("getTaskSummary", () => {
  it("returns a formatted summary", () => {
    const task = createTask("My task", "Some work", "high");
    const summary = getTaskSummary(task.id);
    expect(summary).toContain("[HIGH]");
    expect(summary).toContain("My task");
    expect(summary).toContain("todo");
  });

  it("returns null for non-existent task", () => {
    expect(getTaskSummary("nope")).toBeNull();
  });
});
