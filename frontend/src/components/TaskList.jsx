import TaskItem from './TaskItem';

const TaskList = ({ tasks, onToggle, onDelete }) => {
  if (tasks.length === 0) {
    return <div className="empty-state">No tasks to show. Enjoy your day!</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem 
          key={task._id} 
          task={task} 
          onToggle={onToggle}
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
};

export default TaskList;
