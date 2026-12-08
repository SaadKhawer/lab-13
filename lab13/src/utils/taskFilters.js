const PRIORITY_WEIGHT = {
  high: 3,
  medium: 2,
  low: 1,
};

/**
 * Filters tasks by search text and priority, then sorts by title or priority.
 */
export function filterAndSortTasks(tasks, { search = '', priority = 'all', sortBy = 'title' }) {
  const query = search.trim().toLowerCase();

  const filtered = tasks.filter((task) => {
    const matchesPriority = priority === 'all' || task.priority === priority;
    const matchesQuery = query === '' || task.title.toLowerCase().includes(query);
    return matchesPriority && matchesQuery;
  });

  const sorted = [...filtered];
  if (sortBy === 'priority') {
    sorted.sort((a, b) => {
      const diff = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
      return diff !== 0 ? diff : a.title.localeCompare(b.title);
    });
  } else {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  }

  return sorted;
}

/**
 * Computes derived task statistics without storing redundant counters in state.
 */
export function computeTaskStats(tasks) {
  let done = 0;
  let low = 0;
  let medium = 0;
  let high = 0;

  for (const task of tasks) {
    if (task.done) done += 1;
    if (task.priority === 'low') low += 1;
    else if (task.priority === 'medium') medium += 1;
    else if (task.priority === 'high') high += 1;
  }

  return {
    total: tasks.length,
    done,
    pending: tasks.length - done,
    low,
    medium,
    high,
  };
}
