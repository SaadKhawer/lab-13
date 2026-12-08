import { memo, useState } from 'react';
import { formatCreatedDate } from '../utils/formatTime';
import Badge from './ui/Badge';
import Button from './ui/Button';
import SelectField from './ui/SelectField';
import TextField from './ui/TextField';

const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

const TaskItem = memo(function TaskItem({ task, onToggle, onRemove, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [draftPriority, setDraftPriority] = useState(task.priority);

  const startEdit = () => {
    setDraftTitle(task.title);
    setDraftPriority(task.priority);
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setDraftTitle(task.title);
    setDraftPriority(task.priority);
    setIsEditing(false);
  };

  const saveEdit = (event) => {
    event.preventDefault();
    const trimmed = draftTitle.trim();
    if (!trimmed) return;
    onEdit(task.id, trimmed, draftPriority);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className="task-item task-item-editing">
        <form className="task-edit-form" onSubmit={saveEdit}>
          <TextField
            id={`edit-title-${task.id}`}
            label="Task title"
            type="text"
            value={draftTitle}
            onChange={(event) => setDraftTitle(event.target.value)}
            autoFocus
          />
          <SelectField
            id={`edit-priority-${task.id}`}
            label="Priority"
            value={draftPriority}
            options={PRIORITY_OPTIONS}
            onChange={(event) => setDraftPriority(event.target.value)}
          />
          <div className="task-edit-actions">
            <Button type="submit" size="sm" variant="primary">
              Save
            </Button>
            <Button type="button" size="sm" variant="secondary" onClick={cancelEdit}>
              Cancel
            </Button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className={`task-item ${task.done ? 'is-done' : ''}`}>
      <label className="task-check">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id, !task.done, task.title)}
        />
        <span className="task-title">{task.title}</span>
      </label>

      <div className="task-meta">
        <Badge tone={task.priority}>{task.priority}</Badge>
        <span className="muted task-time">{formatCreatedDate(task.createdAt)}</span>
        <Button size="sm" variant="secondary" onClick={startEdit}>
          Edit
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onRemove(task.id, task.title)}
          aria-label={`Delete ${task.title}`}
        >
          Delete
        </Button>
      </div>
    </li>
  );
});

export default TaskItem;
