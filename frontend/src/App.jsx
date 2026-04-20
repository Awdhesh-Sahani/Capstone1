import { useState, useEffect } from 'react'
import axios from 'axios'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

// Base URL for API
const API_URL = 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add Task
  const addTask = async (taskData) => {
    try {
      const res = await axios.post(API_URL, taskData);
      setTasks([res.data, ...tasks]);
    } catch (err) {
      console.error('Error adding task:', err);
    }
  };

  // Toggle Status
  const toggleStatus = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === 'Pending' ? 'Completed' : 'Pending';
      const res = await axios.put(`${API_URL}/${id}`, { status: newStatus });
      setTasks(tasks.map(task => task._id === id ? res.data : task));
    } catch (err) {
      console.error('Error updating task:', err);
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter(task => task._id !== id));
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  return (
    <div className="container animate-fade-in">
      <header className="header">
        <h1>Task Master</h1>
        <p>Manage your tasks efficiently</p>
      </header>

      <div className="card">
        <TaskForm onAdd={addTask} />
      </div>

      <div className="card">
        {loading ? (
          <div className="empty-state">Loading tasks...</div>
        ) : (
          <TaskList 
            tasks={tasks} 
            onToggle={toggleStatus} 
            onDelete={deleteTask} 
          />
        )}
      </div>
    </div>
  )
}

export default App
