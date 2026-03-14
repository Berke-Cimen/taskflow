import { useState } from 'react';
import { useTaskContext } from '../../context/TaskContext';
import { createTaskList } from '../../utils/taskUtils';
import { DEFAULT_ICONS } from '../../utils/constants';
import {
  Plus,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Edit3,
  Check,
  X,
  Sun,
  Moon,
} from 'lucide-react';

export default function Sidebar() {
  const { state, dispatch } = useTaskContext();
  const [isAdding, setIsAdding] = useState(false);
  const [newListName, setNewListName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('📋');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [showIcons, setShowIcons] = useState(false);

  const handleAddList = () => {
    if (newListName.trim()) {
      const newList = createTaskList(newListName.trim(), selectedIcon, state.lists.length);
      dispatch({ type: 'ADD_LIST', payload: newList });
      dispatch({ type: 'SET_ACTIVE_LIST', payload: newList.id });
      setNewListName('');
      setSelectedIcon('📋');
      setIsAdding(false);
    }
  };

  const handleDeleteList = (id: string) => {
    if (state.lists.length <= 1) return;
    dispatch({ type: 'DELETE_LIST', payload: id });
  };

  const handleStartEdit = (id: string, name: string) => {
    setEditingId(id);
    setEditName(name);
  };

  const handleSaveEdit = () => {
    if (editingId && editName.trim()) {
      dispatch({
        type: 'UPDATE_LIST',
        payload: { id: editingId, updates: { name: editName.trim() } },
      });
    }
    setEditingId(null);
    setEditName('');
  };

  if (!state.sidebarOpen) {
    return (
      <div className="flex flex-col items-center py-4 w-12 bg-notion-sidebar dark:bg-notion-sidebar-dark border-r border-notion-border dark:border-notion-border-dark">
        <button
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          className="p-1.5 rounded-md hover:bg-notion-hover dark:hover:bg-notion-hover-dark text-notion-text-secondary transition-colors"
          title="Open sidebar"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-60 bg-notion-sidebar dark:bg-notion-sidebar-dark border-r border-notion-border dark:border-notion-border-dark h-full animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-3 border-b border-notion-border dark:border-notion-border-dark">
        <div className="flex items-center gap-2">
          <span className="text-lg">✅</span>
          <span className="font-semibold text-sm text-notion-text dark:text-notion-text-dark">
            TaskFlow
          </span>
        </div>
        <button
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          className="p-1 rounded-md hover:bg-notion-hover dark:hover:bg-notion-hover-dark text-notion-text-secondary transition-colors"
        >
          <ChevronLeft size={16} />
        </button>
      </div>

      {/* Lists */}
      <div className="flex-1 overflow-y-auto scrollbar-thin py-2 px-2">
        <div className="text-xs font-medium text-notion-text-secondary uppercase tracking-wider px-2 mb-2">
          Lists
        </div>
        {state.lists
          .sort((a, b) => a.order - b.order)
          .map((list) => {
            const taskCount = state.tasks.filter(
              (t) => t.listId === list.id && !t.completed
            ).length;

            return (
              <div
                key={list.id}
                className={`group flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer mb-0.5 transition-colors ${
                  state.activeListId === list.id
                    ? 'bg-notion-hover dark:bg-notion-hover-dark'
                    : 'hover:bg-notion-hover/50 dark:hover:bg-notion-hover-dark/50'
                }`}
                onClick={() => dispatch({ type: 'SET_ACTIVE_LIST', payload: list.id })}
              >
                <span className="text-base flex-shrink-0">{list.icon}</span>

                {editingId === list.id ? (
                  <div className="flex items-center gap-1 flex-1">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSaveEdit();
                        if (e.key === 'Escape') setEditingId(null);
                      }}
                      className="flex-1 text-sm bg-white dark:bg-notion-bg-dark border border-notion-border dark:border-notion-border-dark rounded px-1.5 py-0.5 outline-none focus:border-notion-accent text-notion-text dark:text-notion-text-dark"
                      autoFocus
                      onClick={(e) => e.stopPropagation()}
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSaveEdit();
                      }}
                      className="p-0.5 text-notion-green hover:bg-green-50 dark:hover:bg-green-900/20 rounded"
                    >
                      <Check size={14} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingId(null);
                      }}
                      className="p-0.5 text-notion-text-secondary hover:bg-notion-hover dark:hover:bg-notion-hover-dark rounded"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <>
                    <span className="flex-1 text-sm text-notion-text dark:text-notion-text-dark truncate">
                      {list.name}
                    </span>
                    {taskCount > 0 && (
                      <span className="text-xs text-notion-text-secondary bg-notion-hover dark:bg-notion-hover-dark rounded-full px-1.5 py-0.5 min-w-[20px] text-center">
                        {taskCount}
                      </span>
                    )}
                    <div className="hidden group-hover:flex items-center gap-0.5">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleStartEdit(list.id, list.name);
                        }}
                        className="p-0.5 text-notion-text-secondary hover:text-notion-text dark:hover:text-notion-text-dark rounded"
                      >
                        <Edit3 size={12} />
                      </button>
                      {state.lists.length > 1 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteList(list.id);
                          }}
                          className="p-0.5 text-notion-text-secondary hover:text-notion-red rounded"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}

        {/* Add new list */}
        {isAdding ? (
          <div className="mt-2 px-2 py-2 bg-white dark:bg-notion-bg-dark border border-notion-border dark:border-notion-border-dark rounded-lg animate-slide-up">
            <div className="flex items-center gap-2 mb-2">
              <button
                onClick={() => setShowIcons(!showIcons)}
                className="text-lg hover:bg-notion-hover dark:hover:bg-notion-hover-dark rounded p-0.5"
              >
                {selectedIcon}
              </button>
              <input
                type="text"
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddList();
                  if (e.key === 'Escape') setIsAdding(false);
                }}
                placeholder="List name..."
                className="flex-1 text-sm bg-transparent outline-none text-notion-text dark:text-notion-text-dark placeholder-notion-text-secondary"
                autoFocus
              />
            </div>
            {showIcons && (
              <div className="grid grid-cols-8 gap-1 mb-2 p-1 bg-notion-sidebar dark:bg-notion-sidebar-dark rounded">
                {DEFAULT_ICONS.map((icon) => (
                  <button
                    key={icon}
                    onClick={() => {
                      setSelectedIcon(icon);
                      setShowIcons(false);
                    }}
                    className={`text-base p-1 rounded hover:bg-notion-hover dark:hover:bg-notion-hover-dark ${
                      selectedIcon === icon ? 'bg-notion-hover dark:bg-notion-hover-dark' : ''
                    }`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            )}
            <div className="flex gap-1">
              <button
                onClick={handleAddList}
                className="flex-1 text-xs bg-notion-accent text-white rounded py-1 hover:bg-notion-accent-hover transition-colors"
              >
                Add
              </button>
              <button
                onClick={() => setIsAdding(false)}
                className="flex-1 text-xs bg-notion-hover dark:bg-notion-hover-dark text-notion-text dark:text-notion-text-dark rounded py-1 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 w-full px-2 py-1.5 text-sm text-notion-text-secondary hover:bg-notion-hover/50 dark:hover:bg-notion-hover-dark/50 rounded-md transition-colors mt-1"
          >
            <Plus size={16} />
            <span>New List</span>
          </button>
        )}
      </div>

      {/* Footer - Theme Toggle */}
      <div className="px-3 py-3 border-t border-notion-border dark:border-notion-border-dark">
        <button
          onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          className="flex items-center gap-2 w-full px-2 py-1.5 text-sm text-notion-text-secondary hover:bg-notion-hover dark:hover:bg-notion-hover-dark rounded-md transition-colors"
        >
          {state.theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          <span>{state.theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
        </button>
      </div>
    </div>
  );
}
