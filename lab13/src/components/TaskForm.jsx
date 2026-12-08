import { useCallback, useEffect, useRef, useState } from 'react';
import { useTasks } from '../context/tasksContext';
import { useToast } from '../context/toastContext';
import { useKeyPress } from '../hooks/useKeyPress';
import Button from './ui/Button';
import SelectField from './ui/SelectField';
import TextField from './ui/TextField';

const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

function TaskForm() {
  const { addTask } = useTasks();
  const { showToast } = useToast();

  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');

  const inputRef = useRef(null);
  const addClickCountRef = useRef(0);

  const focusNewTaskInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  // Focus the New task input when the page opens.
  useEffect(() => {
    focusNewTaskInput();
  }, [focusNewTaskInput]);

  // Custom hook: pressing 'n' outside an input focuses the New task input.
  useKeyPress('n', focusNewTaskInput);

  const handleSubmit = (event) => {
    event.preventDefault();

    addClickCountRef.current += 1;
    console.log(`Add clicked ${addClickCountRef.current} time(s)`);

    const trimmed = title.trim();
    if (!trimmed) {
      focusNewTaskInput();
      return;
    }

    addTask(trimmed, priority);
    showToast(`Task added: ${trimmed}`);
    setTitle('');
    focusNewTaskInput();
  };

  return (
    <section className="panel" aria-labelledby="add-task-heading">
      <div className="panel-header">
        <h2 id="add-task-heading">Add Study Task</h2>
        <span className="muted">Shortcut: press N to focus</span>
      </div>

      <form className="task-form" onSubmit={handleSubmit}>
        <TextField
          id="new-task-title"
          label="New task"
          ref={inputRef}
          type="text"
          placeholder="e.g. Revise React Context API notes"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <SelectField
          id="new-task-priority"
          label="Priority"
          value={priority}
          options={PRIORITY_OPTIONS}
          onChange={(event) => setPriority(event.target.value)}
        />

        <div className="task-form-submit">
          <Button type="submit" variant="primary">
            Add
          </Button>
        </div>
      </form>
    </section>
  );
}

export default TaskForm;
