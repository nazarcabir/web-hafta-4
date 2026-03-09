import { useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import TaskBoard from './components/TaskBoard';
import ToastContainer from './components/ToastContainer';
import { useAntigravity } from './antigravity/store';

function App() {
  const [, store] = useAntigravity();

  useEffect(() => {
    store.fetchTasks();
  }, [store]);

  return (
    <div className="app-container">
      <Dashboard />
      <TaskBoard />
      <ToastContainer />
    </div>
  );
}

export default App;
