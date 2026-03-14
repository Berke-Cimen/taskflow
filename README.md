# TaskFlow ✅

A modern, Notion-inspired to-do list web application built with React, TypeScript, and Tailwind CSS. Fully open-source and designed for productivity.

![TaskFlow](https://img.shields.io/badge/TaskFlow-v1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![React](https://img.shields.io/badge/React-18-blue)

## ✨ Features

- 📋 **Multiple Task Lists** - Organize tasks into separate lists with custom icons
- ✅ **Task Management** - Create, edit, complete, and delete tasks with ease
- 🔀 **Drag & Drop** - Reorder tasks by dragging them to new positions
- 📝 **Markdown Support** - Write rich descriptions using GitHub Flavored Markdown
- 📌 **Subtasks** - Break down tasks into smaller subtasks with progress tracking
- 🎯 **Priority Levels** - Mark tasks as Low, Medium, or High priority
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 💾 **Local Storage** - All data is persisted in your browser's localStorage
- 📱 **Responsive Design** - Works on desktop and tablet screens

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/taskflow.git
cd taskflow
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| [React 18](https://react.dev/) | UI Framework |
| [TypeScript](https://www.typescriptlang.org/) | Type Safety |
| [Vite](https://vitejs.dev/) | Build Tool |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [@dnd-kit](https://dndkit.com/) | Drag & Drop |
| [react-markdown](https://github.com/remarkjs/react-markdown) | Markdown Rendering |
| [Lucide React](https://lucide.dev/) | Icons |

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   └── Sidebar.tsx          # Sidebar with list navigation
│   └── task/
│       ├── TaskItem.tsx         # Individual task row
│       ├── TaskListView.tsx     # Main task list with drag-drop
│       ├── TaskEditor.tsx       # Task detail editor panel
│       └── SubtaskList.tsx      # Subtask management
├── context/
│   └── TaskContext.tsx          # Global state management
├── types/
│   └── index.ts                # TypeScript type definitions
├── utils/
│   ├── constants.ts            # App constants
│   ├── storage.ts              # localStorage helpers
│   └── taskUtils.ts            # Task utility functions
├── App.tsx                      # Root component
├── main.tsx                     # Entry point
└── index.css                    # Global styles
```

## 🎨 Usage

### Creating a Task List
Click **"New List"** in the sidebar to create a new list. Choose an emoji icon and give it a name.

### Adding Tasks
Click **"New task"** in the main area and type your task title. Press Enter to add it.

### Editing a Task
Click on any task to open the editor panel where you can:
- Edit the title
- Set priority (Low / Medium / High)
- Write a markdown description
- Add subtasks

### Drag & Drop
Hover over a task to reveal the drag handle (⠿) on the left, then drag to reorder.

### Markdown in Descriptions
Task descriptions support full GitHub Flavored Markdown:
- **Bold** and *italic* text
- `inline code` and code blocks
- Lists (ordered and unordered)
- Links and images
- Tables and task lists

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by [Notion](https://notion.so)
- Icons by [Lucide](https://lucide.dev/)
- Built with [Vite](https://vitejs.dev/)
