import { useMemo, useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { filterAndSortTasks } from '../utils/taskFilters';
import { generateTasks } from '../utils/taskGenerator';
import Badge from './ui/Badge';
import Button from './ui/Button';
import SelectField from './ui/SelectField';
import TextField from './ui/TextField';

const PRIORITY_FILTER_OPTIONS = [
  { value: 'all', label: 'All priorities' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

const SORT_OPTIONS = [
  { value: 'title', label: 'Title (A-Z)' },
  { value: 'priority', label: 'Priority (High-Low)' },
];

function TaskExplorer() {
  // Generated once via lazy useState initializer.
  const [catalogTasks] = useState(() => generateTasks(5000));

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 350);
  const [priorityFilter, setPriorityFilter] = useLocalStorage('planner_last_filter', 'all');
  const [sortBy, setSortBy] = useState('title');

  // Unrelated local state to demonstrate that useMemo skips re-filtering on unrelated renders.
  const [contrastPreview, setContrastPreview] = useState(false);

  const isSearching = search !== debouncedSearch;

  const matchingTasks = useMemo(() => {
    console.log('filtering...');
    return filterAndSortTasks(catalogTasks, {
      search: debouncedSearch,
      priority: priorityFilter,
      sortBy,
    });
  }, [catalogTasks, debouncedSearch, priorityFilter, sortBy]);

  const visibleTasks = matchingTasks.slice(0, 50);

  return (
    <section
      className={`panel ${contrastPreview ? 'panel-contrast' : ''}`}
      aria-labelledby="explorer-heading"
    >
      <div className="panel-header">
        <div>
          <h2 id="explorer-heading">Study Topic Archive (5,000 Generated Tasks)</h2>
          <p className="muted">
            Showing {visibleTasks.length} of {matchingTasks.length} matches (from{' '}
            {catalogTasks.length} tasks)
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => setContrastPreview((prev) => !prev)}
        >
          {contrastPreview ? 'Standard Card' : 'Dark Card Preview'}
        </Button>
      </div>

      <div className="filter-bar">
        <TextField
          id="archive-search"
          label="Search archive"
          type="search"
          placeholder="Search 5,000 study tasks..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <SelectField
          id="archive-priority"
          label="Priority filter"
          value={priorityFilter}
          options={PRIORITY_FILTER_OPTIONS}
          onChange={(event) => setPriorityFilter(event.target.value)}
        />

        <SelectField
          id="archive-sort"
          label="Sort by"
          value={sortBy}
          options={SORT_OPTIONS}
          onChange={(event) => setSortBy(event.target.value)}
        />
      </div>

      {isSearching && (
        <p className="searching-status" role="status">
          Searching...
        </p>
      )}

      {visibleTasks.length === 0 ? (
        <p className="empty">No matching archive tasks found.</p>
      ) : (
        <ul className="archive-list">
          {visibleTasks.map((task) => (
            <li key={task.id} className="archive-item">
              <span>{task.title}</span>
              <Badge tone={task.priority}>{task.priority}</Badge>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default TaskExplorer;
