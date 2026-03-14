export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
  order: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high' | 'none';
  subtasks: Subtask[];
  listId: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface TaskList {
  id: string;
  name: string;
  icon: string;
  color: string;
  order: number;
  createdAt: string;
}

export interface AppState {
  lists: TaskList[];
  tasks: Task[];
  activeListId: string | null;
  activeTaskId: string | null;
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
}

export type TaskAction =
  | { type: 'SET_STATE'; payload: AppState }
  | { type: 'ADD_LIST'; payload: TaskList }
  | { type: 'UPDATE_LIST'; payload: { id: string; updates: Partial<TaskList> } }
  | { type: 'DELETE_LIST'; payload: string }
  | { type: 'SET_ACTIVE_LIST'; payload: string | null }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: { id: string; updates: Partial<Task> } }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'SET_ACTIVE_TASK'; payload: string | null }
  | { type: 'REORDER_TASKS'; payload: Task[] }
  | { type: 'ADD_SUBTASK'; payload: { taskId: string; subtask: Subtask } }
  | { type: 'UPDATE_SUBTASK'; payload: { taskId: string; subtaskId: string; updates: Partial<Subtask> } }
  | { type: 'DELETE_SUBTASK'; payload: { taskId: string; subtaskId: string } }
  | { type: 'TOGGLE_THEME' }
  | { type: 'TOGGLE_SIDEBAR' };
