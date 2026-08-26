export type TaskStatus = 'todo' | 'in_progress' | 'completed';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Project {
  id: string;
  name: string;
  description?: string;
  color: string;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  projectId: string | null;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TaskFilterOptions {
  search: string;
  status: TaskStatus | 'all';
  priority: TaskPriority | 'all';
  projectId: string | 'all';
}

export type SortField = 'dueDate' | 'priority' | 'title' | 'createdAt';
export type SortDirection = 'asc' | 'desc';

export interface TaskSortOptions {
  field: SortField;
  direction: SortDirection;
}

export type ViewMode = 'landing' | 'dashboard' | 'tasks' | 'projects' | 'board';
