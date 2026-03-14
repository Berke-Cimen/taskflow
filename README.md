<div align="center">

# ✅ TaskFlow

### A Modern, Notion-Inspired To-Do List Application

*Beautiful, fast, and fully open-source task management built with React + TypeScript*

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

[Live Demo](#-getting-started) · [Features](#-features) · [Installation](#-installation) · [Contributing](#-contributing)

---

</div>

## 📖 About

**TaskFlow** is a modern, feature-rich to-do list web application inspired by [Notion](https://notion.so). It provides a clean, beautiful interface with glassmorphism effects, smooth animations, and gradient accents — all while keeping your data securely stored in your browser's localStorage.

Built as a fully client-side application with **zero backend requirements**, TaskFlow is perfect for personal productivity, learning React patterns, or as a starting point for your own task management tool.

---

## ✨ Features

### Core Features
- 📋 **Multiple Task Lists** — Create unlimited lists with custom emoji icons and color themes
- ✅ **Task Management** — Full CRUD operations: create, edit, complete, and delete tasks
- 🔀 **Drag & Drop Reordering** — Intuitively reorder tasks by dragging them to new positions
- 📝 **Markdown Descriptions** — Write rich task descriptions using GitHub Flavored Markdown (GFM)
- 📌 **Subtasks** — Break down complex tasks into smaller subtasks with visual progress tracking
- 🎯 **Priority Levels** — Mark tasks as Low, Medium, or High priority with color-coded indicators
- 🔍 **Smart Filtering** — Filter tasks by All, Active, or Completed status

### Design & UX
- 🌙 **Dark / Light Mode** — Toggle between themes with smooth transitions; auto-detects system preference
- 🎨 **Glassmorphism UI** — Beautiful frosted glass effects with `backdrop-filter: blur()`
- 🌈 **Gradient Accents** — Animated gradient buttons, progress bars, and accent elements
- ✨ **Smooth Animations** — Over 12 custom animations: slide-in, scale-in, bounce, float, shimmer, and more
- 📊 **Dashboard Stats** — Visual statistics cards showing total tasks, completed count, and progress percentage
- 🖱️ **Micro-interactions** — Hover effects, animated checkboxes, rotating icons, and subtle transitions
- 📱 **Responsive Sidebar** — Collapsible sidebar that works on different screen sizes

### Data & Privacy
- 💾 **Local Storage** — All data persists in your browser; no server, no account needed
- 🔒 **Privacy First** — Your data never leaves your device
- 🚀 **Instant Load** — No network requests; everything loads instantly from local storage

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| [React](https://react.dev/) | 18.x | UI component library with hooks and context |
| [TypeScript](https://www.typescriptlang.org/) | 5.x | Static type safety across the entire codebase |
| [Vite](https://vitejs.dev/) | 8.x | Lightning-fast build tool and dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 3.x | Utility-first CSS framework for rapid UI development |
| [@dnd-kit](https://dndkit.com/) | 6.x | Accessible drag-and-drop toolkit for React |
| [react-markdown](https://github.com/remarkjs/react-markdown) | 9.x | Markdown rendering with GFM support |
| [remark-gfm](https://github.com/remarkjs/remark-gfm) | 4.x | GitHub Flavored Markdown plugin (tables, task lists, etc.) |
| [Lucide React](https://lucide.dev/) | Latest | Beautiful, consistent open-source icon library |
| [Inter Font](https://rsms.me/inter/) | Variable | Professional typeface via Google Fonts |

### Architecture Decisions
- **State Management**: React Context + `useReducer` — lightweight, no external state library needed
- **Persistence**: `localStorage` — simple, client-side, zero-config
- **Styling**: Tailwind CSS utility classes + custom CSS for glassmorphism and animations
- **Build Tool**: Vite — instant HMR, optimized production builds

---

## 🚀 Installation

### Prerequisites
- **Node.js** 18.0 or higher — [Download](https://nodejs.org/)
- **npm** 9.0 or higher (comes with Node.js)

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/taskflow.git

# 2. Navigate to the project directory
cd taskflow

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open your browser and navigate to **http://localhost:5173** — that's it! 🎉

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload on `localhost:5173` |
| `npm run build` | Build optimized production bundle to `dist/` directory |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint to check for code quality issues |

### Build for Production

```bash
npm run build
```

This generates an optimized static bundle in the `dist/` folder. You can deploy it to any static hosting service:
- **Vercel**: `npx vercel --prod`
- **Netlify**: Drag & drop the `dist/` folder
- **GitHub Pages**: Use the `dist/` folder as source
- **Any static server**: Just serve the `dist/` directory

---

## � Project Structure

```
taskflow/
├── public/
│   └── favicon.svg              # App favicon
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   └── Sidebar.tsx      # Left sidebar with list navigation, theme toggle
│   │   └── task/
│   │       ├── TaskItem.tsx     # Individual task row with checkbox, drag handle, priority
│   │       ├── TaskListView.tsx # Main view: stats, filters, task list with drag-drop
│   │       ├── TaskEditor.tsx   # Right panel: title editing, priority, markdown, subtasks
│   │       └── SubtaskList.tsx  # Subtask management with progress tracking
│   ├── context/
│   │   └── TaskContext.tsx      # Global state with useReducer + localStorage sync
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces: Task, Subtask, TaskList, AppState
│   ├── utils/
│   │   ├── constants.ts         # App constants: colors, icons, priority config
│   │   ├── storage.ts           # localStorage load/save/clear helpers
│   │   └── taskUtils.ts         # Factory functions, ID generation, date formatting
│   ├── App.tsx                  # Root component: TaskProvider + Layout
│   ├── main.tsx                 # Entry point: ReactDOM render
│   └── index.css                # Global styles: Tailwind, glassmorphism, animations
├── .gitignore                   # Git ignore rules
├── CONTRIBUTING.md              # Contribution guidelines
├── LICENSE                      # MIT License
├── README.md                    # This file
├── index.html                   # HTML entry point
├── package.json                 # Dependencies and scripts
├── postcss.config.js            # PostCSS configuration for Tailwind
├── tailwind.config.js           # Tailwind CSS configuration with custom theme
├── tsconfig.json                # TypeScript configuration
└── vite.config.ts               # Vite build configuration
```

---

## 🎮 How to Use

### 1. Creating Task Lists
Click **"New List"** in the sidebar to create a new list:
- Choose an **emoji icon** from the picker (📋 📝 🎯 💼 🏠 🛒 📚 💡 🚀 ⭐ ❤️ 🔥 🎨 🎵 🏋️ 🌟)
- Pick a **color** for the list badge
- Give it a **name** and click "Create List"

### 2. Adding Tasks
Click the **"New task"** button in the main area:
- Type your task title
- Press **Enter** to add it
- Press **Escape** to cancel

### 3. Managing Tasks
- **Complete**: Click the checkbox to mark as done (with bounce animation!)
- **Edit**: Click on any task to open the editor panel on the right
- **Delete**: Hover over a task and click the trash icon
- **Reorder**: Hover to reveal the drag handle (⠿), then drag to reorder

### 4. Task Editor Panel
Click on a task to open the detail editor where you can:
- **Edit Title** — Click the title to rename
- **Set Priority** — Choose None / Low / Medium / High
- **Write Description** — Use the markdown editor with live preview toggle
- **Manage Subtasks** — Add, complete, or delete subtasks with progress tracking

### 5. Markdown in Descriptions
Task descriptions support full **GitHub Flavored Markdown**:
```markdown
# Headings
**Bold** and *italic* text
`inline code` and code blocks
- Unordered lists
1. Ordered lists
- [ ] Task lists
[Links](https://example.com)
> Blockquotes
| Tables | Work | Too |
```

### 6. Filtering Tasks
Use the filter pills at the top to view:
- **All** — Every task in the list
- **Active** — Only incomplete tasks
- **Done** — Only completed tasks

### 7. Dark / Light Mode
Click the **theme toggle** at the bottom of the sidebar to switch between dark and light mode. The app automatically detects your system preference on first load.

---

## 🎨 Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Brand Blue | `#5c7cfa` | Primary accent, buttons, links |
| Purple | `#cc5de8` | Gradient accents, progress bars |
| Pink | `#f06595` | Gradient endpoints, highlights |
| Teal | `#20c997` | Success states, low priority |
| Orange | `#ff922b` | Medium priority, warnings |
| Rose | `#ff6b6b` | High priority, delete actions |

### UI Effects
- **Glassmorphism**: Semi-transparent backgrounds with `backdrop-filter: blur(20px)`
- **Gradient Shift**: Animated background gradients that shift over 8 seconds
- **Micro-interactions**: Checkbox bounce, icon rotation, card lift on hover
- **Shimmer**: Loading-style shine effect on completed progress bars

---

## 🔧 Data Model

```typescript
interface Task {
  id: string;
  title: string;
  description: string;        // Markdown content
  completed: boolean;
  priority: 'none' | 'low' | 'medium' | 'high';
  subtasks: Subtask[];
  listId: string;
  order: number;               // For drag-drop ordering
  createdAt: string;           // ISO 8601
  updatedAt: string;           // ISO 8601
}

interface Subtask {
  id: string;
  title: string;
  completed: boolean;
  order: number;
}

interface TaskList {
  id: string;
  name: string;
  icon: string;                // Emoji
  color: string;               // Hex color
  order: number;
  createdAt: string;
}
```

All data is stored as JSON in `localStorage` under the key `taskflow-app-data`.

---

## 🤝 Contributing

Contributions are welcome and appreciated! Please read our [Contributing Guide](CONTRIBUTING.md) for details on:

- How to report bugs
- How to suggest features
- Pull request process
- Commit message conventions (Conventional Commits)
- Code style guidelines

### Quick Contribution Steps

```bash
# 1. Fork the repository on GitHub

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/taskflow.git

# 3. Create a feature branch
git checkout -b feature/amazing-feature

# 4. Make your changes and commit
git commit -m "feat: add amazing feature"

# 5. Push to your fork
git push origin feature/amazing-feature

# 6. Open a Pull Request on GitHub
```

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

You are free to use, modify, and distribute this software for personal or commercial purposes.

---

## 🙏 Acknowledgments

- UI inspiration from [Notion](https://notion.so)
- Icons by [Lucide](https://lucide.dev/)
- Font by [Inter](https://rsms.me/inter/)
- Drag & drop by [@dnd-kit](https://dndkit.com/)
- Built with [Vite](https://vitejs.dev/) + [React](https://react.dev/) + [Tailwind CSS](https://tailwindcss.com/)

---

<div align="center">

Made with ❤️ and ☕

⭐ **Star this repo if you find it useful!** ⭐

</div>
