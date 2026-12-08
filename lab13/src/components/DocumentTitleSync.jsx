import { useEffect } from 'react';
import { useTasks } from '../context/tasksContext';

function DocumentTitleSync() {
  const { stats } = useTasks();

  useEffect(() => {
    document.title = stats.pending > 0 ? `Planner (${stats.pending})` : 'Planner';

    return () => {
      document.title = 'Planner';
    };
  }, [stats.pending]);

  return null;
}

export default DocumentTitleSync;
