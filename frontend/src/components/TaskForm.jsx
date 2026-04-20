import { useState } from 'react';

const TaskForm = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();

    if (!title) {
      alert('Please add a task title');
      return;
    }

    onAdd({ title, description });

    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={onSubmit}>
      <div className="form-group">
        <label>Task Title</label>
        <input 
          type="text" 
          className="form-control"
          placeholder="Enter task title" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea 
          className="form-control"
          placeholder="Enter task details (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
      </div>
      <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
        Create Task
      </button>
    </form>
  );
};

export default TaskForm;
