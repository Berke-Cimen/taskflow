import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useTaskContext } from '../../context/TaskContext';
import { getCompletedSubtaskCount } from '../../utils/taskUtils';
import { PRIORITY_CONFIG } from '../../utils/constants';
import type { Task } from '../../types';
import { GripVertical, Trash2, ChevronRight } from 'lucide-react';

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
      className={`group flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all ${
        isDragging ? 'opacity-50 shadow-lg z-50' : ''
      } ${
        isActive
          ? 'bg-notion-accent/10 border border-notion-accent/30'
          : 'hover:bg-notion-hover dark:hover:bg-notion-hover-dark border border-transparent'
      } ${priorityConfig.bg}`}
      onClick={handleClick}
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        className="opacity-0 group-hover:opacity-100 text-notion-text-secondary hover:text-notion-text dark:hover:text-notion-text-dark cursor-grab active:cursor-grabbing transition-opacity flex-shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <GripVertical size={16} />
      </button>

      {/* Checkbox */}
      <button
        onClick={handleToggle}
        className={`flex-shrink-0 w-[18px] h-[18px] rounded border-2 flex items-center justify-center transition-all ${
          task.completed
            ? 'bg-notion-accent border-notion-accent'
            : 'border-gray-300 dark:border-gray-600 hover:border-notion-accent'
        }`}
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
            className={`text-sm truncate ${
              task.completed
                ? 'line-through text-notion-text-secondary'
                : 'text-notion-text dark:text-notion-text-dark'
            }`}
          >
            {task.title}
          </span>
          {task.priority !== 'none' && (
            <span className={`text-xs font-medium ${priorityConfig.color}`}>
              {task.priority === 'high' ? '!!!' : task.priority === 'medium' ? '!!' : '!'}
            </span>
          )}
        </div>

        {/* Subtask progress */}
        {totalSubtasks > 0 && (
          <div className="flex items-center gap-2 mt-1">
            <div className="flex-1 h-1 bg-gray-200 dark:bg-gray-700 rounded-full max-w-[80px]">
              <div
                className="h-1 bg-notion-accent rounded-full transition-all"
                style={{
                  width: `${totalSubtasks > 0 ? (completedSubtasks / totalSubtasks) * 100 : 0}%`,
                }}
              />
            </div>
            <span className="text-xs text-notion-text-secondary">
              {completedSubtasks}/{totalSubtasks}
            </span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          onClick={handleDelete}
          className="opacity-0 group-hover:opacity-100 p-1 text-notion-text-secondary hover:text-notion-red rounded transition-all"
        >
          <Trash2 size={14} />
        </button>
        <ChevronRight
          size={14}
          className={`text-notion-text-secondary transition-transform ${
            isActive ? 'rotate-0' : ''
          }`}
        />
      </div>
    </div>
  );
}
