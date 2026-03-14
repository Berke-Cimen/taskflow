import type { Task, Subtask, TaskList } from '../types';

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

export const createTask = (title: string, listId: string, order: number): Task => ({
  id: generateId(),
  title,
  description: '',
  completed: false,
  priority: 'none',
  subtasks: [],
  listId,
  order,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

export const createSubtask = (title: string, order: number): Subtask => ({
  id: generateId(),
  title,
  completed: false,
  order,
});

export const createTaskList = (name: string, icon: string, order: number): TaskList => ({
  id: generateId(),
  name,
  icon,
  color: '#2383e2',
  order,
  createdAt: new Date().toISOString(),
});

export const getCompletedSubtaskCount = (subtasks: Subtask[]): number => {
  return subtasks.filter((s) => s.completed).length;
};

export const getTaskProgress = (task: Task): number => {
  if (task.subtasks.length === 0) return task.completed ? 100 : 0;
  return Math.round((getCompletedSubtaskCount(task.subtasks) / task.subtasks.length) * 100);
};

export const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
};
