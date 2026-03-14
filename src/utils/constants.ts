export const STORAGE_KEY = 'taskflow-app-data';

export const DEFAULT_COLORS = [
  '#5c7cfa', '#cc5de8', '#f06595', '#ff922b',
  '#20c997', '#22b8cf', '#94d82d', '#fcc419',
];

export const DEFAULT_ICONS = [
  '📋', '📝', '🎯', '💼', '🏠', '🛒', '📚', '💡',
  '🚀', '⭐', '❤️', '🔥', '🎨', '🎵', '🏋️', '🌟',
];

export const PRIORITY_CONFIG = {
  none: { label: 'None', color: 'text-gray-400 dark:text-gray-500', bg: '', icon: '○', gradient: '' },
  low: { label: 'Low', color: 'text-emerald-500', bg: 'priority-low', icon: '!', gradient: 'from-emerald-400 to-teal-400' },
  medium: { label: 'Medium', color: 'text-amber-500', bg: 'priority-medium', icon: '!!', gradient: 'from-amber-400 to-orange-400' },
  high: { label: 'High', color: 'text-rose-500', bg: 'priority-high', icon: '!!!', gradient: 'from-rose-400 to-pink-400' },
};

export const LIST_COLORS = [
  { name: 'Blue', value: '#5c7cfa', gradient: 'from-blue-500 to-indigo-500' },
  { name: 'Purple', value: '#cc5de8', gradient: 'from-purple-500 to-violet-500' },
  { name: 'Pink', value: '#f06595', gradient: 'from-pink-500 to-rose-500' },
  { name: 'Orange', value: '#ff922b', gradient: 'from-orange-500 to-amber-500' },
  { name: 'Teal', value: '#20c997', gradient: 'from-teal-500 to-emerald-500' },
  { name: 'Cyan', value: '#22b8cf', gradient: 'from-cyan-500 to-sky-500' },
];
