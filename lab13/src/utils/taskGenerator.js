const SUBJECTS = [
  'Algorithms',
  'Operating Systems',
  'Database Systems',
  'Computer Networks',
  'Full Stack Web',
  'Linear Algebra',
  'Software Engineering',
  'Discrete Math',
  'AI Foundations',
  'Compiler Design',
];

const ACTIVITIES = [
  'Review lecture notes',
  'Solve practice sheet',
  'Summarize chapter',
  'Prepare lab report',
  'Debug implementation',
  'Revise past paper',
  'Build flashcard deck',
  'Complete reading quiz',
];

const PRIORITIES = ['low', 'medium', 'high'];

/**
 * Generates `count` deterministic fake study tasks for memoized filtering/sorting.
 */
export function generateTasks(count = 5000) {
  const list = new Array(count);
  const baseTime = 1700000000000;

  for (let i = 0; i < count; i++) {
    const subject = SUBJECTS[i % SUBJECTS.length];
    const activity = ACTIVITIES[Math.floor(i / SUBJECTS.length) % ACTIVITIES.length];
    const priority = PRIORITIES[(i * 7 + (i % 3)) % PRIORITIES.length];
    const moduleNum = (i % 12) + 1;

    list[i] = {
      id: `archive-${i + 1}`,
      title: `${subject} Ch.${moduleNum}: ${activity} #${i + 1}`,
      priority,
      done: i % 5 === 0,
      createdAt: baseTime + i * 60000,
    };
  }

  return list;
}
