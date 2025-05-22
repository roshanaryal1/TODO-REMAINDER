import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm/TaskForm';
import TaskList from './components/TaskList/TaskList';
import './App.css';

function App() {
  const initialTasks = [
    {
      "id": 1,
      "task": "Install Node JS",
      "taskStatus": true,
      "description": "Download and install Node.js to enable JavaScript runtime for development."
    }, {
      "id": 2,
      "task": "Install VS Code",
      "taskStatus": true,
      "description": "Set up Visual Studio Code as the code editor for the project."
    }, {
      "id": 3,
      "task": "Create React Application",
      "taskStatus": false,
      "description": "Use the create-react-app tool to initialize a new React project."
    }, {
      "id": 4,
      "task": "Run React Application",
      "taskStatus": true,
      "description": "Start the React development server to view the app in the browser."
    }, {
      "id": 5,
      "task": "Review the project structure",
      "taskStatus": false,
      "description": "Analyze and understand the folder and file structure of the React app."
    }, {
      "id": 6,
      "task": "Rendering JSON list",
      "taskStatus": true,
      "description": "Display a list of items dynamically from a JSON array in the UI."
    }, {
      "id": 7,
      "task": "Using UseState",
      "taskStatus": false,
      "description": "Implement React's useState hook for managing component state."
    }, {
      "id": 8,
      "task": "Adding Hooks",
      "taskStatus": false,
      "description": "Integrate React hooks like useEffect and useState for component logic."
    }
  ];

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : initialTasks;
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = ({ task, description }) => {
    const newTask = {
      id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
      task,
      taskStatus: false,
      description
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTaskStatus = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, taskStatus: !task.taskStatus } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const removeCompletedTasks = () => {
    setTasks(tasks.filter(task => !task.taskStatus));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>React To-Do List</h1>
        <p>Manage your tasks efficiently</p>
      </header>
      
      <main className="app-content">
        <TaskForm onAddTask={addTask} />
        <TaskList 
          tasks={tasks} 
          onToggleStatus={toggleTaskStatus}
          onDeleteTask={deleteTask}
          onRemoveCompleted={removeCompletedTasks}
        />
      </main>
      
      <footer className="app-footer">
        <p>Total tasks: {tasks.length} | Completed: {tasks.filter(t => t.taskStatus).length}</p>
      </footer>
    </div>
  );
}

export default App;