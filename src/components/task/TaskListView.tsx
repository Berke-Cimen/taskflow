import { useState, useMemo } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useTaskContext } from '../../context/TaskContext';
import { createTask } from '../../utils/taskUtils';
import TaskItem from './TaskItem';
import TaskEditor from './TaskEditor';
import { Plus, CheckCircle2, ListTodo, Filter } from 'lucide-react';

type FilterType = 'all' | 'active' | 'completed';

export default function TaskListView() {
  const { state, dispatch } = useTaskContext();
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [isAddingTask, setIsAddingTask] = useState(false);

  const activeList = state.lists.find((l) => l.id === state.activeListId);
  const activeTask = state.tasks.find((t) => t.id === state.activeTaskId);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const filteredTasks = useMemo(() => {
    if (!state.activeListId) return [];
    let tasks = state.tasks
      .filter((t) => t.listId === state.activeListId)
      .sort((a, b) => a.order - b.order);

    if (filter === 'active') tasks = tasks.filter((t) => !t.completed);
    if (filter === 'completed') tasks = tasks.filter((t) => t.completed);

    return tasks;
  }, [state.tasks, state.activeListId, filter]);

  const taskStats = useMemo(() => {
    const listTasks = state.tasks.filter((t) => t.listId === state.activeListId);
    return {
      total: listTasks.length,
      completed: listTasks.filter((t) => t.completed).length,
      active: listTasks.filter((t) => !t.completed).length,
    };
  }, [state.tasks, state.activeListId]);

  const handleAddTask = () => {
    if (newTaskTitle.trim() && state.activeListId) {
      const task = createTask(newTaskTitle.trim(), state.activeListId, filteredTasks.length);
      dispatch({ type: 'ADD_TASK', payload: task });
      setNewTaskTitle('');
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = filteredTasks.findIndex((t) => t.id === active.id);
    const newIndex = filteredTasks.findIndex((t) => t.id === over.id);

    if (oldIndex === -1 || newIndex === -1) return;

    const reordered = [...filteredTasks];
    const [removed] = reordered.splice(oldIndex, 1);
    reordered.splice(newIndex, 0, removed);

    const updatedTasks = reordered.map((task, index) => ({
      ...task,
      order: index,
    }));

    dispatch({ type: 'REORDER_TASKS', payload: updatedTasks });
  };

  if (!activeList) {
    return (
      <div className="flex-1 flex items-center justify-center bg-notion-bg dark:bg-notion-bg-dark">
        <div className="text-center">
          <ListTodo size={48} className="mx-auto text-notion-text-secondary mb-4" />
          <h2 className="text-lg font-medium text-notion-text dark:text-notion-text-dark mb-2">
            No list selected
          </h2>
          <p className="text-sm text-notion-text-secondary">
            Create a new list from the sidebar to get started.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 h-full overflow-hidden">
      {/* Main task list */}
      <div className="flex-1 flex flex-col h-full bg-notion-bg dark:bg-notion-bg-dark overflow-hidden">
        {/* List Header */}
        <div className="px-6 pt-6 pb-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">{activeList.icon}</span>
            <h1 className="text-2xl font-bold text-notion-text dark:text-notion-text-dark">
              {activeList.name}
            </h1>
          </div>

          {/* Stats & Filter */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-sm text-notion-text-secondary">
              <span className="flex items-center gap-1">
                <ListTodo size={14} />
                {taskStats.total} tasks
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 size={14} />
                {taskStats.completed} done
              </span>
              {taskStats.total > 0 && (
                <span className="text-notion-accent font-medium">
                  {Math.round((taskStats.completed / taskStats.total) * 100)}%
                </span>
              )}
            </div>

            <div className="flex items-center gap-1">
              <Filter size={14} className="text-notion-text-secondary mr-1" />
              {(['all', 'active', 'completed'] as FilterType[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-2.5 py-1 text-xs rounded-md transition-colors capitalize ${
                    filter === f
                      ? 'bg-notion-accent text-white'
                      : 'text-notion-text-secondary hover:bg-notion-hover dark:hover:bg-notion-hover-dark'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Add task input */}
        <div className="px-6 pb-3">
          {isAddingTask ? (
            <div className="flex items-center gap-2 p-3 bg-notion-sidebar dark:bg-notion-sidebar-dark rounded-lg border border-notion-border dark:border-notion-border-dark animate-slide-up">
              <div className="w-[18px] h-[18px] rounded border-2 border-gray-300 dark:border-gray-600 flex-shrink-0" />
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddTask();
                  if (e.key === 'Escape') {
                    setIsAddingTask(false);
                    setNewTaskTitle('');
                  }
                }}
                placeholder="What needs to be done?"
                className="flex-1 text-sm bg-transparent outline-none text-notion-text dark:text-notion-text-dark placeholder-notion-text-secondary"
                autoFocus
              />
              <button
                onClick={handleAddTask}
                className="px-3 py-1 text-xs bg-notion-accent text-white rounded hover:bg-notion-accent-hover transition-colors"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setIsAddingTask(false);
                  setNewTaskTitle('');
                }}
                className="px-3 py-1 text-xs text-notion-text-secondary hover:bg-notion-hover dark:hover:bg-notion-hover-dark rounded transition-colors"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsAddingTask(true)}
              className="flex items-center gap-2 w-full p-3 text-sm text-notion-text-secondary hover:bg-notion-sidebar dark:hover:bg-notion-sidebar-dark rounded-lg border border-dashed border-notion-border dark:border-notion-border-dark transition-colors"
            >
              <Plus size={18} />
              <span>New task</span>
            </button>
          )}
        </div>

        {/* Task list */}
        <div className="flex-1 overflow-y-auto scrollbar-thin px-6 pb-6">
          {filteredTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 bg-notion-sidebar dark:bg-notion-sidebar-dark rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 size={32} className="text-notion-text-secondary" />
              </div>
              <h3 className="text-base font-medium text-notion-text dark:text-notion-text-dark mb-1">
                {filter === 'completed'
                  ? 'No completed tasks'
                  : filter === 'active'
                  ? 'All tasks completed! 🎉'
                  : 'No tasks yet'}
              </h3>
              <p className="text-sm text-notion-text-secondary">
                {filter === 'all'
                  ? 'Click "New task" to add your first task.'
                  : 'Try changing the filter.'}
              </p>
            </div>
          ) : (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={filteredTasks.map((t) => t.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-1">
                  {filteredTasks.map((task) => (
                    <TaskItem key={task.id} task={task} />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </div>
      </div>

      {/* Editor Panel */}
      {activeTask && (
        <div className="w-[400px] flex-shrink-0 h-full overflow-hidden">
          <TaskEditor key={activeTask.id} task={activeTask} />
        </div>
      )}
    </div>
  );
}
