import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useTaskContext } from '../../context/TaskContext';
import SubtaskList from './SubtaskList';
import { formatDate } from '../../utils/taskUtils';
import { PRIORITY_CONFIG } from '../../utils/constants';
import type { Task } from '../../types';
import { X, Calendar, Flag, FileText, Eye, Edit3 } from 'lucide-react';

interface TaskEditorProps {
  task: Task;
}

export default function TaskEditor({ task }: TaskEditorProps) {
  const { dispatch } = useTaskContext();
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [showPreview, setShowPreview] = useState(false);

  const handleTitleSave = () => {
    if (title.trim() && title !== task.title) {
      dispatch({
        type: 'UPDATE_TASK',
        payload: { id: task.id, updates: { title: title.trim() } },
      });
    }
    setIsEditingTitle(false);
  };

  const handleDescriptionChange = (value: string) => {
    setDescription(value);
    dispatch({
      type: 'UPDATE_TASK',
      payload: { id: task.id, updates: { description: value } },
    });
  };

  const handlePriorityChange = (priority: Task['priority']) => {
    dispatch({
      type: 'UPDATE_TASK',
      payload: { id: task.id, updates: { priority } },
    });
  };

  const handleClose = () => {
    dispatch({ type: 'SET_ACTIVE_TASK', payload: null });
  };

  const priorities: Task['priority'][] = ['none', 'low', 'medium', 'high'];

  return (
    <div className="flex flex-col h-full border-l border-notion-border dark:border-notion-border-dark bg-notion-bg dark:bg-notion-bg-dark animate-slide-in">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-notion-border dark:border-notion-border-dark">
        <div className="flex items-center gap-2 text-notion-text-secondary text-xs">
          <Calendar size={12} />
          <span>Created {formatDate(task.createdAt)}</span>
          {task.updatedAt !== task.createdAt && (
            <>
              <span>·</span>
              <span>Updated {formatDate(task.updatedAt)}</span>
            </>
          )}
        </div>
        <button
          onClick={handleClose}
          className="p-1 text-notion-text-secondary hover:text-notion-text dark:hover:text-notion-text-dark hover:bg-notion-hover dark:hover:bg-notion-hover-dark rounded transition-colors"
        >
          <X size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-5">
        {/* Title */}
        {isEditingTitle ? (
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleTitleSave}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleTitleSave();
              if (e.key === 'Escape') {
                setTitle(task.title);
                setIsEditingTitle(false);
              }
            }}
            className="w-full text-xl font-bold bg-transparent outline-none border-b-2 border-notion-accent pb-1 text-notion-text dark:text-notion-text-dark"
            autoFocus
          />
        ) : (
          <h2
            onClick={() => setIsEditingTitle(true)}
            className={`text-xl font-bold cursor-text hover:bg-notion-hover/50 dark:hover:bg-notion-hover-dark/50 rounded px-1 -mx-1 py-0.5 transition-colors ${
              task.completed
                ? 'line-through text-notion-text-secondary'
                : 'text-notion-text dark:text-notion-text-dark'
            }`}
          >
            {task.title}
          </h2>
        )}

        {/* Priority */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-notion-text-secondary uppercase tracking-wider">
            <Flag size={12} />
            <span>Priority</span>
          </div>
          <div className="flex gap-1.5">
            {priorities.map((p) => {
              const config = PRIORITY_CONFIG[p];
              return (
                <button
                  key={p}
                  onClick={() => handlePriorityChange(p)}
                  className={`px-3 py-1 text-xs rounded-full border transition-all ${
                    task.priority === p
                      ? `${config.color} border-current font-medium`
                      : 'text-notion-text-secondary border-notion-border dark:border-notion-border-dark hover:border-gray-400'
                  }`}
                >
                  {config.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Description / Markdown Editor */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-medium text-notion-text-secondary uppercase tracking-wider">
              <FileText size={12} />
              <span>Description</span>
            </div>
            <button
              onClick={() => setShowPreview(!showPreview)}
              className={`flex items-center gap-1 px-2 py-0.5 text-xs rounded transition-colors ${
                showPreview
                  ? 'bg-notion-accent text-white'
                  : 'text-notion-text-secondary hover:bg-notion-hover dark:hover:bg-notion-hover-dark'
              }`}
            >
              {showPreview ? (
                <>
                  <Edit3 size={10} />
                  <span>Edit</span>
                </>
              ) : (
                <>
                  <Eye size={10} />
                  <span>Preview</span>
                </>
              )}
            </button>
          </div>

          {showPreview ? (
            <div className="markdown-preview min-h-[120px] p-3 bg-notion-sidebar dark:bg-notion-sidebar-dark rounded-lg text-sm text-notion-text dark:text-notion-text-dark">
              {description ? (
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{description}</ReactMarkdown>
              ) : (
                <p className="text-notion-text-secondary italic">No description yet...</p>
              )}
            </div>
          ) : (
            <textarea
              value={description}
              onChange={(e) => handleDescriptionChange(e.target.value)}
              placeholder="Add a description... (Markdown supported)"
              className="w-full min-h-[120px] p-3 text-sm bg-notion-sidebar dark:bg-notion-sidebar-dark rounded-lg outline-none resize-y text-notion-text dark:text-notion-text-dark placeholder-notion-text-secondary border border-transparent focus:border-notion-accent/30 transition-colors font-mono"
            />
          )}
          {!showPreview && (
            <p className="text-xs text-notion-text-secondary">
              💡 Markdown supported: **bold**, *italic*, `code`, lists, links, and more
            </p>
          )}
        </div>

        {/* Subtasks */}
        <div className="border-t border-notion-border dark:border-notion-border-dark pt-4">
          <SubtaskList task={task} />
        </div>
      </div>
    </div>
  );
}
