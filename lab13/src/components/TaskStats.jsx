import { useMemo } from 'react';
import { useTasks } from '../context/tasksContext';
import { computeTaskStats } from '../utils/taskFilters';

function TaskStats() {
  const { tasks } = useTasks();
  const stats = useMemo(() => computeTaskStats(tasks), [tasks]);

  return (
    <section className="stats-grid" aria-label="Task statistics">
      <div className="stat-card">
        <span className="stat-label">Total</span>
        <strong className="stat-value">{stats.total}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Done</span>
        <strong className="stat-value stat-done">{stats.done}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Pending</span>
        <strong className="stat-value stat-pending">{stats.pending}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">High Priority</span>
        <strong className="stat-value stat-high">{stats.high}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Medium Priority</span>
        <strong className="stat-value stat-medium">{stats.medium}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Low Priority</span>
        <strong className="stat-value stat-low">{stats.low}</strong>
      </div>
    </section>
  );
}

export default TaskStats;
