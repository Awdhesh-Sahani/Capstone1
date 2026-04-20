const TaskItem = ({ task, onToggle, onDelete }) => {
  const isCompleted = task.status === 'Completed';
  
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="task-item animate-fade-in">
      <div className="task-content">
        <div className={`task-title ${isCompleted ? 'completed-text' : ''}`}>
          {task.title}
          <span className={`badge ${isCompleted ? 'badge-completed' : 'badge-pending'}`}>
            {task.status}
          </span>
        </div>
        {task.description && (
          <div className="task-desc">{task.description}</div>
        )}
        <div className="task-meta">
          <span>Added: {formatDate(task.createdAt)}</span>
        </div>
      </div>
      
      <div className="task-actions">
        <button 
          className="btn btn-sm btn-primary" 
          onClick={() => onToggle(task._id, task.status)}
        >
          {isCompleted ? 'Mark Pending' : 'Mark Completed'}
        </button>
        <button 
          className="btn btn-sm btn-danger" 
          onClick={() => onDelete(task._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
