import { useState } from 'react';
import { useTaskContext } from '../../context/TaskContext';
import { createSubtask } from '../../utils/taskUtils';
import type { Task } from '../../types';
import { Plus, Trash2, GripVertical } from 'lucide-react';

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

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-xs font-medium text-notion-text-secondary uppercase tracking-wider">
          Subtasks
          {task.subtasks.length > 0 && (
            <span className="ml-1 text-notion-accent">
              ({task.subtasks.filter((s) => s.completed).length}/{task.subtasks.length})
            </span>
          )}
        </h4>
      </div>

      {/* Progress bar */}
      {task.subtasks.length > 0 && (
        <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mb-3">
          <div
            className="h-1.5 bg-notion-accent rounded-full transition-all duration-300"
            style={{
              width: `${(task.subtasks.filter((s) => s.completed).length / task.subtasks.length) * 100}%`,
            }}
          />
        </div>
      )}

      {/* Subtask items */}
      {sortedSubtasks.map((subtask) => (
        <div
          key={subtask.id}
          className="group flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-notion-hover dark:hover:bg-notion-hover-dark transition-colors"
        >
          <GripVertical size={12} className="text-notion-text-secondary opacity-0 group-hover:opacity-100 cursor-grab" />

          <button
            onClick={() => handleToggleSubtask(subtask.id, subtask.completed)}
            className={`flex-shrink-0 w-4 h-4 rounded border-2 flex items-center justify-center transition-all ${
              subtask.completed
                ? 'bg-notion-accent border-notion-accent'
                : 'border-gray-300 dark:border-gray-600 hover:border-notion-accent'
            }`}
          >
            {subtask.completed && (
              <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>

          <span
            className={`flex-1 text-sm ${
              subtask.completed
                ? 'line-through text-notion-text-secondary'
                : 'text-notion-text dark:text-notion-text-dark'
            }`}
          >
            {subtask.title}
          </span>

          <button
            onClick={() => handleDeleteSubtask(subtask.id)}
            className="opacity-0 group-hover:opacity-100 p-0.5 text-notion-text-secondary hover:text-notion-red rounded transition-all"
          >
            <Trash2 size={12} />
          </button>
        </div>
      ))}

      {/* Add subtask */}
      {isAdding ? (
        <div className="flex items-center gap-2 py-1.5 px-2 animate-slide-up">
          <div className="w-4 h-4 rounded border-2 border-gray-300 dark:border-gray-600 flex-shrink-0" />
          <input
            type="text"
            value={newSubtaskTitle}
            onChange={(e) => setNewSubtaskTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleAddSubtask();
              }
              if (e.key === 'Escape') {
                setIsAdding(false);
                setNewSubtaskTitle('');
              }
            }}
            onBlur={() => {
              if (newSubtaskTitle.trim()) {
                handleAddSubtask();
              }
              setIsAdding(false);
            }}
            placeholder="Add a subtask..."
            className="flex-1 text-sm bg-transparent outline-none text-notion-text dark:text-notion-text-dark placeholder-notion-text-secondary"
            autoFocus
          />
        </div>
      ) : (
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 w-full py-1.5 px-2 text-sm text-notion-text-secondary hover:bg-notion-hover/50 dark:hover:bg-notion-hover-dark/50 rounded-md transition-colors"
        >
          <Plus size={14} />
          <span>Add subtask</span>
        </button>
      )}
    </div>
  );
}
