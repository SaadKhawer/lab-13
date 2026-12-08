import { useEffect, useMemo, useReducer } from 'react';
import { computeTaskStats } from '../utils/taskFilters';
import { TasksContext } from './tasksContext';
import { tasksReducer } from './tasksReducer';

const STORAGE_KEY = 'planner_tasks';

const STARTER_TASKS = [
  {
    id: 'starter-1',
    title: 'Review React Hooks rules and dependency arrays',
    priority: 'high',
    done: false,
    createdAt: 1733640000000,
  },
  {
    id: 'starter-2',
    title: 'Practice pure reducer patterns with useReducer',
    priority: 'medium',
    done: false,
    createdAt: 1733643600000,
  },
  {
    id: 'starter-3',
    title: 'Read Context API and memoization notes',
    priority: 'low',
    done: true,
    createdAt: 1733647200000,
  },
  {
    id: 'starter-4',
    title: 'Finish Lab 13 Study Planner tasks',
    priority: 'high',
    done: false,
    createdAt: 1733650800000,
  },
];

function createTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function loadInitialTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return STARTER_TASKS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : STARTER_TASKS;
  } catch {
    return STARTER_TASKS;
  }
}

function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, undefined, loadInitialTasks);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage errors if localStorage is blocked or full.
    }
  }, [tasks]);

  const actions = useMemo(
    () => ({
      addTask: (title, priority) => {
        const task = {
          id: createTaskId(),
          title,
          priority,
          done: false,
          createdAt: Date.now(),
        };
        dispatch({ type: 'add', task });
        return task;
      },
      toggleTask: (id) => dispatch({ type: 'toggle', id }),
      removeTask: (id) => dispatch({ type: 'remove', id }),
      editTask: (id, title, priority) => dispatch({ type: 'edit', id, title, priority }),
      clearCompleted: () => dispatch({ type: 'clearCompleted' }),
    }),
    [],
  );

  const stats = useMemo(() => computeTaskStats(tasks), [tasks]);

  const value = useMemo(
    () => ({
      tasks,
      stats,
      ...actions,
    }),
    [tasks, stats, actions],
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export default TasksProvider;
