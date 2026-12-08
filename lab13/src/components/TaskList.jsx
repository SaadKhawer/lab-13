import { useCallback } from 'react';
import { useTasks } from '../context/tasksContext';
import { useToast } from '../context/toastContext';
import TaskItem from './TaskItem';
import Button from './ui/Button';

function TaskList() {
  const { tasks, stats, toggleTask, removeTask, editTask, clearCompleted } = useTasks();
  const { showToast } = useToast();

  const handleToggle = useCallback(
    (id, nextDone, title) => {
      toggleTask(id);
      showToast(nextDone ? `Task completed: ${title}` : `Task reopened: ${title}`);
    },
    [toggleTask, showToast],
  );

  const handleRemove = useCallback(
    (id, title) => {
      removeTask(id);
      showToast(`Task deleted: ${title}`);
    },
    [removeTask, showToast],
  );

  const handleEdit = useCallback(
    (id, title, priority) => {
      editTask(id, title, priority);
      showToast(`Task updated: ${title}`);
    },
    [editTask, showToast],
  );

  const handleClearCompleted = useCallback(() => {
    clearCompleted();
    showToast('Cleared completed tasks');
  }, [clearCompleted, showToast]);

  return (
    <section className="panel" aria-labelledby="task-list-heading">
      <div className="panel-header">
        <div>
          <h2 id="task-list-heading">My Study Tasks</h2>
          <p className="muted">
            {stats.pending} pending, {stats.done} completed
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={handleClearCompleted}
          disabled={stats.done === 0}
        >
          Clear completed ({stats.done})
        </Button>
      </div>

      {tasks.length === 0 ? (
        <p className="empty">No study tasks yet. Add one above to get started.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onRemove={handleRemove}
              onEdit={handleEdit}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default TaskList;
