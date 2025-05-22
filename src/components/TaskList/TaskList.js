import React from 'react';
import TaskItem from '../TaskItem/TaskItem';
import './TaskList.css';

const TaskList = ({ tasks, onToggleStatus, onDeleteTask, onRemoveCompleted }) => {
  const completedTasks = tasks.filter(task => task.taskStatus);
  const pendingTasks = tasks.filter(task => !task.taskStatus);

  return (
    <div className="task-list-container">
      {pendingTasks.length > 0 && (
        <div className="task-section">
          <h2>Pending Tasks ({pendingTasks.length})</h2>
          <div className="tasks">
            {pendingTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleStatus={onToggleStatus}
                onDeleteTask={onDeleteTask}
              />
            ))}
          </div>
        </div>
      )}

      {completedTasks.length > 0 && (
        <div className="task-section">
          <div className="section-header">
            <h2>Completed Tasks ({completedTasks.length})</h2>
            <button 
              className="remove-completed"
              onClick={onRemoveCompleted}
            >
              Clear All
            </button>
          </div>
          <div className="tasks">
            {completedTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleStatus={onToggleStatus}
                onDeleteTask={onDeleteTask}
              />
            ))}
          </div>
        </div>
      )}

      {tasks.length === 0 && (
        <div className="empty-state">
          <p>No tasks found. Add a new task to get started!</p>
        </div>
      )}
    </div>
  );
};

export default TaskList;