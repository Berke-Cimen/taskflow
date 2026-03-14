import { TaskProvider } from './context/TaskContext';
import Sidebar from './components/layout/Sidebar';
import TaskListView from './components/task/TaskListView';

export default function App() {
  return (
    <TaskProvider>
      <div className="flex h-screen overflow-hidden bg-notion-bg dark:bg-notion-bg-dark">
        <Sidebar />
        <TaskListView />
      </div>
    </TaskProvider>
  );
}
