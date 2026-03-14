export const STORAGE_KEY = 'notion-todo-app';

export const DEFAULT_COLORS = [
  '#2383e2', '#eb5757', '#fa8c16', '#fadb14',
  '#52c41a', '#9b59b6', '#e91e63', '#00bcd4',
];

export const DEFAULT_ICONS = [
  '📋', '📝', '🎯', '💼', '🏠', '🛒', '📚', '💡',
  '🚀', '⭐', '❤️', '🔥', '🎨', '🎵', '🏋️', '🌟',
];

export const PRIORITY_CONFIG = {
  none: { label: 'No Priority', color: 'text-gray-400', bg: '' },
  low: { label: 'Low', color: 'text-notion-green', bg: 'bg-green-50 dark:bg-green-900/20' },
  medium: { label: 'Medium', color: 'text-notion-orange', bg: 'bg-orange-50 dark:bg-orange-900/20' },
  high: { label: 'High', color: 'text-notion-red', bg: 'bg-red-50 dark:bg-red-900/20' },
};
