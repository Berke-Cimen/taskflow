import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useTaskContext } from '../../context/TaskContext';
import SubtaskList from './SubtaskList';
import { formatDate } from '../../utils/taskUtils';
import { PRIORITY_CONFIG } from '../../utils/constants';
import type { Task } from '../../types';
import { X, Calendar, Flag, FileText, Eye, Edit3, Clock, Sparkles } from 'lucide-react';

interface TaskEditorProps {
  task: Task;
}

export default function TaskEditor({ task }: TaskEditorProps) {
  const { dispatch } = useTaskContext();
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    setTitle(task.title);
    setDescription(task.description);
    setShowPreview(false);
  }, [task.id, task.title, task.description]);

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
    <div className="flex flex-col h-full glass border-l border-white/20 dark:border-white/5 animate-slide-in-right">
      {/* Header with gradient accent */}
      <div className="relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 via-accent-purple to-accent-pink" />
        <div className="flex items-center justify-between px-5 py-4">
          <div className="flex items-center gap-4 text-txt-secondary dark:text-txt-dark-secondary text-xs">
            <span className="flex items-center gap-1.5">
              <Calendar size={12} className="text-brand-500" />
              {formatDate(task.createdAt)}
            </span>
            {task.updatedAt !== task.createdAt && (
              <span className="flex items-center gap-1.5">
                <Clock size={12} className="text-accent-purple" />
                {formatDate(task.updatedAt)}
              </span>
            )}
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 text-txt-secondary hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-all duration-200 hover:rotate-90"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-5 pb-5 space-y-6">
        {/* Title */}
        {isEditingTitle ? (
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleTitleSave}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleTitleSave();
              if (e.key === 'Escape') { setTitle(task.title); setIsEditingTitle(false); }
            }}
            className="w-full text-xl font-bold bg-transparent outline-none border-b-2 border-brand-500 pb-2 text-txt-primary dark:text-txt-dark"
            autoFocus
          />
        ) : (
          <h2
            onClick={() => setIsEditingTitle(true)}
            className={`text-xl font-bold cursor-text hover:bg-white/30 dark:hover:bg-white/5 rounded-lg px-2 -mx-2 py-1.5 transition-all duration-200 ${
              task.completed
                ? 'line-through text-txt-secondary dark:text-txt-dark-secondary opacity-60'
                : 'text-txt-primary dark:text-txt-dark'
            }`}
          >
            {task.title || 'Untitled'}
          </h2>
        )}

        {/* Priority */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-txt-secondary dark:text-txt-dark-secondary uppercase tracking-wider">
            <Flag size={12} className="text-brand-500" />
            <span>Priority</span>
          </div>
          <div className="flex gap-2">
            {priorities.map((p) => {
              const config = PRIORITY_CONFIG[p];
              const isSelected = task.priority === p;
              return (
                <button
                  key={p}
                  onClick={() => handlePriorityChange(p)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-all duration-300 ${
                    isSelected
                      ? p === 'none'
                        ? 'bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-txt-primary dark:text-txt-dark'
                        : `bg-gradient-to-r ${config.gradient} text-white border-transparent shadow-sm`
                      : 'border-gray-200 dark:border-gray-700 text-txt-secondary hover:border-brand-300 dark:hover:border-brand-600 hover:bg-white/50 dark:hover:bg-white/5'
                  }`}
                >
                  {config.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Description / Markdown Editor */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-txt-secondary dark:text-txt-dark-secondary uppercase tracking-wider">
              <FileText size={12} className="text-brand-500" />
              <span>Description</span>
            </div>
            <button
              onClick={() => setShowPreview(!showPreview)}
              className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-lg transition-all duration-300 ${
                showPreview
                  ? 'btn-gradient text-white'
                  : 'text-txt-secondary hover:text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/20'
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
            <div className="markdown-preview min-h-[140px] p-4 glass-card rounded-xl text-sm text-txt-primary dark:text-txt-dark">
              {description ? (
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{description}</ReactMarkdown>
              ) : (
                <div className="flex flex-col items-center justify-center py-6 text-txt-secondary">
                  <Sparkles size={24} className="mb-2 text-brand-400 animate-float" />
                  <p className="italic text-sm">No description yet...</p>
                </div>
              )}
            </div>
          ) : (
            <textarea
              value={description}
              onChange={(e) => handleDescriptionChange(e.target.value)}
              placeholder="Write your notes here... (Markdown supported ✨)"
              className="w-full min-h-[140px] p-4 text-sm glass-card rounded-xl outline-none resize-y text-txt-primary dark:text-txt-dark placeholder-txt-secondary/60 border border-transparent focus:border-brand-300/50 dark:focus:border-brand-600/30 transition-all duration-300 font-mono leading-relaxed"
            />
          )}
          {!showPreview && (
            <div className="flex items-center gap-2 text-[10px] text-txt-secondary dark:text-txt-dark-secondary bg-brand-50/50 dark:bg-brand-900/10 px-3 py-1.5 rounded-lg">
              <Sparkles size={10} className="text-brand-500" />
              <span>Supports **bold**, *italic*, `code`, lists, tables, and more</span>
            </div>
          )}
        </div>

        {/* Subtasks */}
        <div className="pt-2 border-t border-gray-200/50 dark:border-gray-700/30">
          <SubtaskList task={task} />
        </div>
      </div>
    </div>
  );
}
