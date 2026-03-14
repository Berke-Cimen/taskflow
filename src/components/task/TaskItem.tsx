import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useTaskContext } from '../../context/TaskContext';
import { getCompletedSubtaskCount } from '../../utils/taskUtils';
import { PRIORITY_CONFIG } from '../../utils/constants';
import type { Task } from '../../types';
import { GripVertical, Trash2, ChevronRight, ListChecks } from 'lucide-react';

interface TaskItemProps {
  task: Task;
}

export default function TaskItem({ task }: TaskItemProps) {
  const { state, dispatch } = useTaskContext();
  const isActive = state.activeTaskId === task.id;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const priorityConfig = PRIORITY_CONFIG[task.priority];
  const completedSubtasks = getCompletedSubtaskCount(task.subtasks);
  const totalSubtasks = task.subtasks.length;
  const progress = totalSubtasks > 0 ? (completedSubtasks / totalSubtasks) * 100 : 0;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({
      type: 'UPDATE_TASK',
      payload: { id: task.id, updates: { completed: !task.completed } },
    });
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({ type: 'DELETE_TASK', payload: task.id });
  };

  const handleClick = () => {
    dispatch({ type: 'SET_ACTIVE_TASK', payload: task.id });
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-300 border ${
        isDragging
          ? 'opacity-60 shadow-xl z-50 scale-[1.02] rotate-1'
          : ''
      } ${
        isActive
          ? 'glass-card border-brand-300/50 dark:border-brand-600/30 shadow-glow-brand/20'
          : 'border-transparent hover:glass-card'
      } ${task.priority !== 'none' ? priorityConfig.bg : ''}`}
      onClick={handleClick}
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        className="opacity-0 group-hover:opacity-60 hover:!opacity-100 text-txt-secondary cursor-grab active:cursor-grabbing transition-all duration-200 flex-shrink-0 -ml-1"
        onClick={(e) => e.stopPropagation()}
      >
        <GripVertical size={16} />
      </button>

      {/* Checkbox */}
      <button
        onClick={handleToggle}
        className={`checkbox-custom w-5 h-5 ${task.completed ? 'checked' : 'unchecked'}`}
      >
        {task.completed && (
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span
            className={`text-sm transition-all duration-300 ${
              task.completed
                ? 'line-through text-txt-secondary dark:text-txt-dark-secondary opacity-60'
                : 'text-txt-primary dark:text-txt-dark font-medium'
            }`}
          >
            {task.title}
          </span>

          {/* Priority indicator */}
          {task.priority !== 'none' && (
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-gradient-to-r ${priorityConfig.gradient} text-white`}>
              {priorityConfig.icon}
            </span>
          )}

          {/* Description indicator */}
          {task.description && (
            <div className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse-soft flex-shrink-0" />
          )}
        </div>

        {/* Subtask progress */}
        {totalSubtasks > 0 && (
          <div className="flex items-center gap-2 mt-1.5">
            <ListChecks size={11} className="text-txt-secondary dark:text-txt-dark-secondary" />
            <div className="flex-1 h-1.5 bg-gray-200/80 dark:bg-gray-700/50 rounded-full max-w-[100px] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-brand-500 to-accent-purple"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[10px] font-medium text-txt-secondary dark:text-txt-dark-secondary">
              {completedSubtasks}/{totalSubtasks}
            </span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          onClick={handleDelete}
          className="opacity-0 group-hover:opacity-60 hover:!opacity-100 p-1.5 text-txt-secondary hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-all duration-200"
        >
          <Trash2 size={14} />
        </button>
        <ChevronRight
          size={14}
          className={`text-txt-secondary transition-all duration-300 ${
            isActive ? 'text-brand-500 rotate-90' : 'opacity-0 group-hover:opacity-60'
          }`}
        />
      </div>
    </div>
  );
}
