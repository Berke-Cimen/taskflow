import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { AppState, TaskAction, Task } from '../types';
import { loadState, saveState } from '../utils/storage';
import { createTaskList } from '../utils/taskUtils';

const defaultList = createTaskList('My Tasks', '📋', 0);

const initialState: AppState = {
  lists: [defaultList],
  tasks: [],
  activeListId: defaultList.id,
  activeTaskId: null,
  theme: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  sidebarOpen: true,
};

function appReducer(state: AppState, action: TaskAction): AppState {
  switch (action.type) {
    case 'SET_STATE':
      return action.payload;

    case 'ADD_LIST':
      return { ...state, lists: [...state.lists, action.payload] };

    case 'UPDATE_LIST':
      return {
        ...state,
        lists: state.lists.map((l) =>
          l.id === action.payload.id ? { ...l, ...action.payload.updates } : l
        ),
      };

    case 'DELETE_LIST': {
      const newLists = state.lists.filter((l) => l.id !== action.payload);
      const newTasks = state.tasks.filter((t) => t.listId !== action.payload);
      const newActiveListId =
        state.activeListId === action.payload
          ? newLists.length > 0
            ? newLists[0].id
            : null
          : state.activeListId;
      return {
        ...state,
        lists: newLists,
        tasks: newTasks,
        activeListId: newActiveListId,
        activeTaskId: null,
      };
    }

    case 'SET_ACTIVE_LIST':
      return { ...state, activeListId: action.payload, activeTaskId: null };

    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] };

    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id
            ? { ...t, ...action.payload.updates, updatedAt: new Date().toISOString() }
            : t
        ),
      };

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
        activeTaskId: state.activeTaskId === action.payload ? null : state.activeTaskId,
      };

    case 'SET_ACTIVE_TASK':
      return { ...state, activeTaskId: action.payload };

    case 'REORDER_TASKS':
      return {
        ...state,
        tasks: state.tasks.map((t) => {
          const updated = action.payload.find((u: Task) => u.id === t.id);
          return updated ? { ...t, order: updated.order } : t;
        }),
      };

    case 'ADD_SUBTASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.taskId
            ? {
                ...t,
                subtasks: [...t.subtasks, action.payload.subtask],
                updatedAt: new Date().toISOString(),
              }
            : t
        ),
      };

    case 'UPDATE_SUBTASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.taskId
            ? {
                ...t,
                subtasks: t.subtasks.map((s) =>
                  s.id === action.payload.subtaskId
                    ? { ...s, ...action.payload.updates }
                    : s
                ),
                updatedAt: new Date().toISOString(),
              }
            : t
        ),
      };

    case 'DELETE_SUBTASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.taskId
            ? {
                ...t,
                subtasks: t.subtasks.filter((s) => s.id !== action.payload.subtaskId),
                updatedAt: new Date().toISOString(),
              }
            : t
        ),
      };

    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };

    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };

    default:
      return state;
  }
}

interface TaskContextType {
  state: AppState;
  dispatch: React.Dispatch<TaskAction>;
}

const TaskContext = createContext<TaskContextType | null>(null);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState, (initial) => {
    const saved = loadState();
    if (saved) {
      return {
        ...saved,
        sidebarOpen: saved.sidebarOpen ?? true,
        theme: saved.theme ?? initial.theme,
      };
    }
    return initial;
  });

  // Save to localStorage on state changes
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Apply theme class to document
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme]);

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext(): TaskContextType {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
}
