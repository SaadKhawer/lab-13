/**
 * Pure reducer managing the Study Planner task list.
 * Every task has shape: { id, title, priority, done, createdAt }.
 */
export function tasksReducer(state, action) {
  switch (action.type) {
    case 'add':
      return [action.task, ...state];

    case 'toggle':
      return state.map((task) =>
        task.id === action.id ? { ...task, done: !task.done } : task,
      );

    case 'remove':
      return state.filter((task) => task.id !== action.id);

    case 'edit':
      return state.map((task) =>
        task.id === action.id
          ? { ...task, title: action.title, priority: action.priority }
          : task,
      );

    case 'clearCompleted':
      return state.filter((task) => !task.done);

    default:
      throw new Error(`Unknown tasksReducer action: ${action?.type}`);
  }
}
