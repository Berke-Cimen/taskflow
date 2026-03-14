import { useState } from 'react';
import { useTaskContext } from '../../context/TaskContext';
import { createSubtask } from '../../utils/taskUtils';
import type { Task } from '../../types';
import { Plus, Trash2, GripVertical, CheckCircle2 } from 'lucide-react';

interface SubtaskListProps {
  task: Task;
}

export default function SubtaskList({ task }: SubtaskListProps) {
  const { dispatch } = useTaskContext();
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleAddSubtask = () => {
    if (newSubtaskTitle.trim()) {
      const subtask = createSubtask(newSubtaskTitle.trim(), task.subtasks.length);
      dispatch({
        type: 'ADD_SUBTASK',
        payload: { taskId: task.id, subtask },
      });
      setNewSubtaskTitle('');
    }
  };

  const handleToggleSubtask = (subtaskId: string, completed: boolean) => {
    dispatch({
      type: 'UPDATE_SUBTASK',
      payload: {
        taskId: task.id,
        subtaskId,
        updates: { completed: !completed },
      },
    });
  };

  const handleDeleteSubtask = (subtaskId: string) => {
    dispatch({
      type: 'DELETE_SUBTASK',
      payload: { taskId: task.id, subtaskId },
    });
  };

  const sortedSubtasks = [...task.subtasks].sort((a, b) => a.order - b.order);
  const completedCount = task.subtasks.filter((s) => s.completed).length;
  const progress = task.subtasks.length > 0 ? (completedCount / task.subtasks.length) * 100 : 0;

  return (
    <div className="space-y-2">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={14} className="text-brand-500" />
          <h4 className="text-xs font-semibold text-txt-secondary dark:text-txt-dark-secondary uppercase tracking-wider">
            Subtasks
          </h4>
          {task.subtasks.length > 0 && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gradient-to-r from-brand-500 to-accent-purple text-white">
              {completedCount}/{task.subtasks.length}
            </span>
          )}
        </div>
      </div>

      {/* Progress bar */}
      {task.subtasks.length > 0 && (
        <div className="relative w-full h-2 bg-gray-200/80 dark:bg-gray-700/50 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700 ease-out bg-gradient-to-r from-brand-500 via-accent-purple to-accent-pink"
            style={{ width: `${progress}%` }}
          />
          {progress === 100 && (
            <div className="absolute inset-0 shimmer rounded-full" />
          )}
        </div>
      )}

      {/* Subtask items */}
      <div className="space-y-0.5">
        {sortedSubtasks.map((subtask, index) => (
          <div
            key={subtask.id}
            className="group flex items-center gap-2.5 py-2 px-2.5 rounded-lg hover:bg-white/50 dark:hover:bg-white/5 transition-all duration-200 animate-slide-up"
            style={{ animationDelay: `${index * 30}ms` }}
          >
            <GripVertical size={12} className="text-txt-secondary opacity-0 group-hover:opacity-40 cursor-grab flex-shrink-0" />

            <button
              onClick={() => handleToggleSubtask(subtask.id, subtask.completed)}
              className={`checkbox-custom w-4 h-4 rounded-md ${subtask.completed ? 'checked' : 'unchecked'}`}
            >
              {subtask.completed && (
                <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>

            <span
              className={`flex-1 text-sm transition-all duration-300 ${
                subtask.completed
                  ? 'line-through text-txt-secondary dark:text-txt-dark-secondary opacity-50'
                  : 'text-txt-primary dark:text-txt-dark'
              }`}
            >
              {subtask.title}
            </span>

            <button
              onClick={() => handleDeleteSubtask(subtask.id)}
              className="opacity-0 group-hover:opacity-60 hover:!opacity-100 p-1 text-txt-secondary hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-all duration-200"
            >
              <Trash2 size={12} />
            </button>
          </div>
        ))}
      </div>

      {/* Add subtask */}
      {isAdding ? (
        <div className="flex items-center gap-2.5 py-2 px-2.5 glass-card rounded-lg animate-scale-in">
          <div className="w-4 h-4 rounded-md border-2 border-brand-300 dark:border-brand-600 flex-shrink-0" />
          <input
            type="text"
            value={newSubtaskTitle}
            onChange={(e) => setNewSubtaskTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddSubtask();
              if (e.key === 'Escape') { setIsAdding(false); setNewSubtaskTitle(''); }
            }}
            onBlur={() => {
              if (newSubtaskTitle.trim()) handleAddSubtask();
              setIsAdding(false);
            }}
            placeholder="Add a subtask..."
            className="flex-1 text-sm bg-transparent outline-none text-txt-primary dark:text-txt-dark placeholder-txt-secondary"
            autoFocus
          />
        </div>
      ) : (
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 w-full py-2 px-2.5 text-sm text-txt-secondary hover:text-brand-500 hover:bg-brand-50/50 dark:hover:bg-brand-900/10 rounded-lg transition-all duration-300 group"
        >
          <Plus size={14} className="group-hover:rotate-90 transition-transform duration-300" />
          <span className="font-medium">Add subtask</span>
        </button>
      )}
    </div>
  );
}
