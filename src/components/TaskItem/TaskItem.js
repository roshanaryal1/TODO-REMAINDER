import React from 'react';
import './TaskItem.css';

const TaskItem = ({ task, onToggleStatus, onDeleteTask }) => {
  const handleStatusChange = () => {
    onToggleStatus(task.id);
  };

  const handleDelete = () => {
    onDeleteTask(task.id);
  };

  return (
    <div className={`task-item ${task.taskStatus ? 'completed' : ''}`}>
      <div className="task-content">
        <div className="task-header">
          <h3>{task.task}</h3>
          <div className="task-actions">
            <button className="delete-button" onClick={handleDelete}>
              <span role="img" aria-label="delete">🗑️</span>
            </button>
          </div>
        </div>
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}
      </div>
      <div className="task-status">
        <label className="checkbox-container">
          <input
            type="checkbox"
            checked={task.taskStatus}
            onChange={handleStatusChange}
          />
          <span className="checkmark"></span>
          <span className="status-text">
            {task.taskStatus ? 'Completed' : 'Mark as complete'}
          </span>
        </label>
      </div>
    </div>
  );
};

export default TaskItem;