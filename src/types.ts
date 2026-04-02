export interface Task {
  id: string;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "done";
  priority: "low" | "medium" | "high";
  createdAt: string;
  updatedAt: string;
  assignee?: string;
}

export interface User {
  id: string;
  username: string;
  role: "admin" | "member";
}

export interface AuthToken {
  userId: string;
  role: string;
  issuedAt: number;
  expiresAt: number;
}
