import { tasksReducer } from '../src/context/tasksReducer.js';

const before = [];
const afterAdd = tasksReducer(before, {
  type: 'add',
  task: {
    id: 1,
    title: 'Read',
    priority: 'high',
    done: false,
    createdAt: 0,
  },
});

console.log('--- After ADD action ---');
console.log('before:', before);
console.log('afterAdd:', afterAdd);

const afterToggle = tasksReducer(afterAdd, {
  type: 'toggle',
  id: 1,
});

console.log('\n--- After TOGGLE action ---');
console.log('afterAdd (unchanged):', afterAdd);
console.log('afterToggle:', afterToggle);
