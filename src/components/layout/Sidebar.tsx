import { useState } from 'react';
import { useTaskContext } from '../../context/TaskContext';
import { createTaskList } from '../../utils/taskUtils';
import { DEFAULT_ICONS, LIST_COLORS } from '../../utils/constants';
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
  Sparkles,
  LayoutList,
} from 'lucide-react';

export default function Sidebar() {
  const { state, dispatch } = useTaskContext();
  const [isAdding, setIsAdding] = useState(false);
  const [newListName, setNewListName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('📋');
  const [selectedColor, setSelectedColor] = useState(LIST_COLORS[0].value);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [showIcons, setShowIcons] = useState(false);

  const handleAddList = () => {
    if (newListName.trim()) {
      const newList = createTaskList(newListName.trim(), selectedIcon, state.lists.length);
      newList.color = selectedColor;
      dispatch({ type: 'ADD_LIST', payload: newList });
      dispatch({ type: 'SET_ACTIVE_LIST', payload: newList.id });
      setNewListName('');
      setSelectedIcon('📋');
      setSelectedColor(LIST_COLORS[0].value);
      setIsAdding(false);
      setShowIcons(false);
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

  // Collapsed sidebar
  if (!state.sidebarOpen) {
    return (
      <div className="flex flex-col items-center py-4 w-14 glass gradient-sidebar border-r border-white/20 dark:border-white/5">
        <button
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          className="p-2 rounded-xl hover:bg-brand-500/10 text-brand-500 transition-all duration-300 hover:scale-110"
          title="Open sidebar"
        >
          <ChevronRight size={18} />
        </button>
        <div className="mt-4 space-y-2">
          {state.lists.map((list) => (
            <button
              key={list.id}
              onClick={() => dispatch({ type: 'SET_ACTIVE_LIST', payload: list.id })}
              className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all duration-300 hover:scale-110 ${
                state.activeListId === list.id
                  ? 'bg-brand-500/15 shadow-glow-brand'
                  : 'hover:bg-white/50 dark:hover:bg-white/5'
              }`}
              title={list.name}
            >
              {list.icon}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-64 gradient-sidebar border-r border-white/20 dark:border-white/5 h-full animate-slide-in-left">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-accent-purple flex items-center justify-center shadow-glow-brand">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-bold text-base bg-gradient-to-r from-brand-600 to-accent-purple bg-clip-text text-transparent">
            TaskFlow
          </span>
        </div>
        <button
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-txt-secondary transition-all duration-200"
        >
          <ChevronLeft size={16} />
        </button>
      </div>

      {/* Lists Section */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-3 pb-2">
        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-txt-secondary dark:text-txt-dark-secondary uppercase tracking-widest px-2 mb-2">
          <LayoutList size={10} />
          <span>Your Lists</span>
        </div>

        {state.lists
          .sort((a, b) => a.order - b.order)
          .map((list, index) => {
            const taskCount = state.tasks.filter(
              (t) => t.listId === list.id && !t.completed
            ).length;
            const isActive = state.activeListId === list.id;

            return (
              <div
                key={list.id}
                className={`group flex items-center gap-2.5 px-2.5 py-2 rounded-xl cursor-pointer mb-1 transition-all duration-300 animate-slide-up ${
                  isActive
                    ? 'glass-card shadow-md'
                    : 'hover:bg-white/40 dark:hover:bg-white/5'
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => dispatch({ type: 'SET_ACTIVE_LIST', payload: list.id })}
              >
                {/* Icon with colored bg */}
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0 transition-all duration-300 ${
                    isActive ? 'shadow-sm scale-110' : 'group-hover:scale-105'
                  }`}
                  style={{
                    background: `${list.color}15`,
                    border: `1px solid ${list.color}30`,
                  }}
                >
                  {list.icon}
                </div>

                {editingId === list.id ? (
                  <div className="flex items-center gap-1 flex-1 min-w-0">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSaveEdit();
                        if (e.key === 'Escape') setEditingId(null);
                      }}
                      className="flex-1 text-sm bg-white dark:bg-surface-card-dark border border-brand-300 dark:border-brand-700 rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-brand-500/30 text-txt-primary dark:text-txt-dark min-w-0"
                      autoFocus
                      onClick={(e) => e.stopPropagation()}
                    />
                    <button
                      onClick={(e) => { e.stopPropagation(); handleSaveEdit(); }}
                      className="p-1 text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg transition-colors"
                    >
                      <Check size={14} />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); setEditingId(null); }}
                      className="p-1 text-txt-secondary hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <>
                    <span className={`flex-1 text-sm truncate transition-colors ${
                      isActive ? 'font-semibold text-txt-primary dark:text-txt-dark' : 'text-txt-secondary dark:text-txt-dark-secondary'
                    }`}>
                      {list.name}
                    </span>

                    {taskCount > 0 && (
                      <span
                        className="text-[10px] font-bold rounded-full px-2 py-0.5 min-w-[22px] text-center text-white"
                        style={{ background: list.color }}
                      >
                        {taskCount}
                      </span>
                    )}

                    <div className="hidden group-hover:flex items-center gap-0.5 flex-shrink-0">
                      <button
                        onClick={(e) => { e.stopPropagation(); handleStartEdit(list.id, list.name); }}
                        className="p-1 text-txt-secondary hover:text-brand-500 rounded-lg transition-all hover:bg-brand-50 dark:hover:bg-brand-900/20"
                      >
                        <Edit3 size={12} />
                      </button>
                      {state.lists.length > 1 && (
                        <button
                          onClick={(e) => { e.stopPropagation(); handleDeleteList(list.id); }}
                          className="p-1 text-txt-secondary hover:text-rose-500 rounded-lg transition-all hover:bg-rose-50 dark:hover:bg-rose-900/20"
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
          <div className="mt-2 p-3 glass-card rounded-xl animate-scale-in">
            <div className="flex items-center gap-2 mb-3">
              <button
                onClick={() => setShowIcons(!showIcons)}
                className="text-lg hover:scale-125 transition-transform p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
              >
                {selectedIcon}
              </button>
              <input
                type="text"
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddList();
                  if (e.key === 'Escape') { setIsAdding(false); setShowIcons(false); }
                }}
                placeholder="List name..."
                className="flex-1 text-sm bg-transparent outline-none text-txt-primary dark:text-txt-dark placeholder-txt-secondary"
                autoFocus
              />
            </div>

            {showIcons && (
              <div className="grid grid-cols-8 gap-1 mb-3 p-2 bg-white/50 dark:bg-white/5 rounded-lg">
                {DEFAULT_ICONS.map((icon) => (
                  <button
                    key={icon}
                    onClick={() => { setSelectedIcon(icon); setShowIcons(false); }}
                    className={`text-sm p-1.5 rounded-lg hover:bg-brand-100 dark:hover:bg-brand-900/30 transition-all hover:scale-110 ${
                      selectedIcon === icon ? 'bg-brand-100 dark:bg-brand-900/30 scale-110' : ''
                    }`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            )}

            {/* Color picker */}
            <div className="flex gap-1.5 mb-3">
              {LIST_COLORS.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setSelectedColor(c.value)}
                  className={`w-6 h-6 rounded-full transition-all duration-200 ${
                    selectedColor === c.value ? 'ring-2 ring-offset-2 ring-offset-white dark:ring-offset-surface-dark scale-110' : 'hover:scale-110'
                  }`}
                  style={{ background: c.value, ['--tw-ring-color' as string]: c.value }}
                  title={c.name}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleAddList}
                className="flex-1 text-xs font-medium btn-gradient text-white rounded-lg py-2 transition-all"
              >
                Create List
              </button>
              <button
                onClick={() => { setIsAdding(false); setShowIcons(false); }}
                className="flex-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-txt-secondary rounded-lg py-2 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 w-full px-2.5 py-2 text-sm text-txt-secondary hover:text-brand-500 hover:bg-brand-50/50 dark:hover:bg-brand-900/10 rounded-xl transition-all duration-300 mt-1 group"
          >
            <div className="w-8 h-8 rounded-lg bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center group-hover:bg-brand-100 dark:group-hover:bg-brand-900/30 transition-all group-hover:scale-105">
              <Plus size={16} className="text-brand-500" />
            </div>
            <span className="font-medium">New List</span>
          </button>
        )}
      </div>

      {/* Footer */}
      <div className="px-3 py-3 border-t border-white/20 dark:border-white/5">
        <button
          onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          className="flex items-center gap-2.5 w-full px-2.5 py-2 text-sm rounded-xl transition-all duration-300 group hover:bg-white/40 dark:hover:bg-white/5"
        >
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-500 ${
            state.theme === 'light'
              ? 'bg-indigo-100 text-indigo-600 group-hover:rotate-[30deg]'
              : 'bg-amber-100 text-amber-600 group-hover:rotate-[-30deg]'
          }`}>
            {state.theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </div>
          <span className="text-txt-secondary dark:text-txt-dark-secondary font-medium">
            {state.theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </span>
        </button>
      </div>
    </div>
  );
}
