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
import {
  Plus,
  CheckCircle2,
  ListTodo,
  Filter,
  Sparkles,
  Target,
  TrendingUp,
  Inbox,
} from 'lucide-react';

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

  const completionRate = taskStats.total > 0
    ? Math.round((taskStats.completed / taskStats.total) * 100)
    : 0;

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
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-brand-500/20 to-accent-purple/20 flex items-center justify-center">
            <Inbox size={36} className="text-brand-500 animate-float" />
          </div>
          <h2 className="text-xl font-bold text-txt-primary dark:text-txt-dark mb-2">
            No list selected
          </h2>
          <p className="text-sm text-txt-secondary dark:text-txt-dark-secondary max-w-[250px]">
            Create a new list from the sidebar to start organizing your tasks.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 h-full overflow-hidden">
      {/* Main task list */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* List Header with gradient banner */}
        <div className="px-8 pt-8 pb-4">
          {/* Title area */}
          <div className="flex items-center gap-4 mb-5 animate-slide-down">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-lg transition-all duration-300 hover:scale-110 hover:rotate-6"
              style={{
                background: `linear-gradient(135deg, ${activeList.color}30, ${activeList.color}10)`,
                border: `2px solid ${activeList.color}40`,
              }}
            >
              {activeList.icon}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-txt-primary dark:text-txt-dark">
                {activeList.name}
              </h1>
              <p className="text-xs text-txt-secondary dark:text-txt-dark-secondary mt-0.5">
                {taskStats.total === 0
                  ? 'No tasks yet — create your first one!'
                  : `${taskStats.active} active · ${taskStats.completed} completed`}
              </p>
            </div>
          </div>

          {/* Stats cards */}
          {taskStats.total > 0 && (
            <div className="grid grid-cols-3 gap-3 mb-5 animate-slide-up">
              <div className="glass-card rounded-xl px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center">
                  <ListTodo size={16} className="text-brand-600 dark:text-brand-400" />
                </div>
                <div>
                  <p className="text-lg font-bold text-txt-primary dark:text-txt-dark">{taskStats.total}</p>
                  <p className="text-[10px] text-txt-secondary dark:text-txt-dark-secondary font-medium uppercase tracking-wider">Total</p>
                </div>
              </div>
              <div className="glass-card rounded-xl px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="text-lg font-bold text-txt-primary dark:text-txt-dark">{taskStats.completed}</p>
                  <p className="text-[10px] text-txt-secondary dark:text-txt-dark-secondary font-medium uppercase tracking-wider">Done</p>
                </div>
              </div>
              <div className="glass-card rounded-xl px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                  <TrendingUp size={16} className="text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-lg font-bold text-txt-primary dark:text-txt-dark">{completionRate}%</p>
                  <p className="text-[10px] text-txt-secondary dark:text-txt-dark-secondary font-medium uppercase tracking-wider">Progress</p>
                </div>
              </div>
            </div>
          )}

          {/* Filter pills */}
          <div className="flex items-center justify-between animate-fade-in">
            <div className="flex items-center gap-1.5 bg-white/50 dark:bg-white/5 rounded-xl p-1">
              {(['all', 'active', 'completed'] as FilterType[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all duration-300 capitalize ${
                    filter === f
                      ? 'bg-gradient-to-r from-brand-500 to-accent-purple text-white shadow-sm'
                      : 'text-txt-secondary dark:text-txt-dark-secondary hover:text-txt-primary dark:hover:text-txt-dark hover:bg-white/50 dark:hover:bg-white/5'
                  }`}
                >
                  {f === 'all' ? `All (${taskStats.total})` : f === 'active' ? `Active (${taskStats.active})` : `Done (${taskStats.completed})`}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-txt-secondary dark:text-txt-dark-secondary">
              <Filter size={12} />
              <span className="text-[10px] font-medium uppercase tracking-wider">Filter</span>
            </div>
          </div>
        </div>

        {/* Add task input */}
        <div className="px-8 pb-3">
          {isAddingTask ? (
            <div className="flex items-center gap-3 p-4 glass-card rounded-xl animate-scale-in">
              <div className="w-5 h-5 rounded-md border-2 border-brand-300 dark:border-brand-600 flex-shrink-0 animate-pulse-soft" />
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddTask();
                  if (e.key === 'Escape') { setIsAddingTask(false); setNewTaskTitle(''); }
                }}
                placeholder="What needs to be done?"
                className="flex-1 text-sm bg-transparent outline-none text-txt-primary dark:text-txt-dark placeholder-txt-secondary/60 font-medium"
                autoFocus
              />
              <button
                onClick={handleAddTask}
                className="px-4 py-1.5 text-xs font-medium btn-gradient text-white rounded-lg"
              >
                Add Task
              </button>
              <button
                onClick={() => { setIsAddingTask(false); setNewTaskTitle(''); }}
                className="px-4 py-1.5 text-xs font-medium text-txt-secondary hover:text-txt-primary dark:hover:text-txt-dark bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-all"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsAddingTask(true)}
              className="flex items-center gap-3 w-full p-4 text-sm text-txt-secondary hover:text-brand-500 glass-card rounded-xl border-2 border-dashed border-gray-200/80 dark:border-gray-700/50 hover:border-brand-300/50 dark:hover:border-brand-600/30 transition-all duration-300 group"
            >
              <div className="w-8 h-8 rounded-lg bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center group-hover:bg-brand-100 dark:group-hover:bg-brand-900/30 transition-all group-hover:scale-110 group-hover:rotate-90 duration-300">
                <Plus size={16} className="text-brand-500" />
              </div>
              <span className="font-medium">New task</span>
              <span className="text-xs text-txt-secondary/50 dark:text-txt-dark-secondary/50 ml-auto">Press to add</span>
            </button>
          )}
        </div>

        {/* Task list */}
        <div className="flex-1 overflow-y-auto scrollbar-thin px-8 pb-8">
          {filteredTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
              <div className="relative mb-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-100 to-purple-100 dark:from-brand-900/30 dark:to-purple-900/30 flex items-center justify-center">
                  {filter === 'completed' ? (
                    <CheckCircle2 size={36} className="text-brand-400" />
                  ) : filter === 'active' ? (
                    <Sparkles size={36} className="text-brand-400 animate-float" />
                  ) : (
                    <Target size={36} className="text-brand-400 animate-float" />
                  )}
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-r from-brand-500 to-accent-purple flex items-center justify-center animate-bounce-in">
                  {filter === 'active' ? (
                    <span className="text-white text-xs">🎉</span>
                  ) : (
                    <Plus size={12} className="text-white" />
                  )}
                </div>
              </div>
              <h3 className="text-base font-bold text-txt-primary dark:text-txt-dark mb-1.5">
                {filter === 'completed'
                  ? 'No completed tasks yet'
                  : filter === 'active'
                  ? 'All tasks completed! 🎉'
                  : 'Start your journey'}
              </h3>
              <p className="text-sm text-txt-secondary dark:text-txt-dark-secondary max-w-[280px]">
                {filter === 'all'
                  ? 'Click "New task" above to add your first task and start being productive.'
                  : 'Try switching to a different filter to see your tasks.'}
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
                <div className="space-y-1.5">
                  {filteredTasks.map((task, index) => (
                    <div
                      key={task.id}
                      className="animate-slide-up"
                      style={{ animationDelay: `${index * 40}ms` }}
                    >
                      <TaskItem task={task} />
                    </div>
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </div>
      </div>

      {/* Editor Panel */}
      {activeTask && (
        <div className="w-[420px] flex-shrink-0 h-full overflow-hidden">
          <TaskEditor key={activeTask.id} task={activeTask} />
        </div>
      )}
    </div>
  );
}
