# Lab 13 — Study Planner (`lab13-planner`)

A Study Planner built with React Hooks, custom hooks, and the Context API (no external state or UI libraries) for **CS-301L: Full Stack Web Development (Lab 13)**.

---

## How to Run

```bash
npm install
npm run dev
```

Additional commands:

```bash
npm run lint                  # Run oxlint (Rules of Hooks & component export checks)
npm run build                 # Production build with Vite
node scripts/reducer-check.js # Verify tasksReducer purity in Node
```

---

## Component Tree

```text
App
└── ThemeProvider
    └── ToastProvider
        └── TasksProvider
            ├── DocumentTitleSync
            ├── OfflineBanner
            ├── Header
            │   ├── ClockWidget (mounted when "Show clock" is checked)
            │   └── ThemeToggle
            ├── main
            │   ├── TaskStats
            │   ├── TaskForm
            │   ├── TaskList
            │   │   └── TaskItem (React.memo)
            │   └── TaskExplorer
            └── BackToTop
```

---

## Hooks Inventory

| Hook | File | Purpose |
| --- | --- | --- |
| `useState` | `Header.jsx`, `ClockWidget.jsx`, `BackToTop.jsx`, `TaskForm.jsx`, `TaskItem.jsx`, `TaskExplorer.jsx`, `ToastProvider.jsx`, `useLocalStorage.js`, `useDebounce.js`, `useOnlineStatus.js` | Manages local UI state, form inputs, clock timestamp, scroll visibility, and toast list. |
| `useEffect` | `ClockWidget.jsx`, `BackToTop.jsx`, `DocumentTitleSync.jsx`, `TaskForm.jsx`, `ThemeProvider.jsx`, `ToastProvider.jsx`, `TasksProvider.jsx`, custom hooks | Runs side effects (intervals, scroll/network/key listeners, `document.title`, `data-theme`, `localStorage`, initial focus) and cleans up resources. |
| `useRef` | `TaskForm.jsx`, `ToastProvider.jsx`, `useKeyPress.js` | Stores DOM input reference, persistent Add-click count, active toast timer IDs, and latest key handler without causing extra renders. |
| `useMemo` | `TaskStats.jsx`, `TaskExplorer.jsx`, `TasksProvider.jsx`, `ThemeProvider.jsx`, `ToastProvider.jsx` | Memoizes derived task stats, filtering/sorting of 5,000 archive tasks, and context provider values. |
| `useCallback` | `TaskForm.jsx`, `TaskList.jsx`, `ThemeProvider.jsx`, `ToastProvider.jsx` | Stabilizes event handlers and context action callbacks so memoized children (`TaskItem`) avoid unnecessary re-renders. |
| `useReducer` | `TasksProvider.jsx` | Manages the Study Planner task list transitions cleanly through a pure reducer (`tasksReducer.js`) with lazy `localStorage` initialization. |
| `useContext` | `tasksContext.js`, `themeContext.js`, `toastContext.js` | Reads shared tasks, theme, and toast functions cleanly inside consumer components via custom context hooks. |
| `useLocalStorage` | `src/hooks/useLocalStorage.js` | Synchronizes state with `localStorage` JSON safely using lazy initialization and `try/catch`. |
| `useDebounce` | `src/hooks/useDebounce.js` | Delays propagating rapid search input updates until typing pauses for the configured delay. |
| `useOnlineStatus` | `src/hooks/useOnlineStatus.js` | Subscribes to browser `online`/`offline` events and returns live connectivity status. |
| `useKeyPress` | `src/hooks/useKeyPress.js` | Registers a global keyboard shortcut (`N`) outside editable elements to focus the new task input. |
| `useTasks` | `src/context/tasksContext.js` | Accesses `TasksContext` and throws a descriptive error if called outside `TasksProvider`. |
| `useTheme` | `src/context/themeContext.js` | Accesses `ThemeContext` and throws a descriptive error if called outside `ThemeProvider`. |
| `useToast` | `src/context/toastContext.js` | Accesses `ToastContext` and throws a descriptive error if called outside `ToastProvider`. |

---

## Task Explanations

### Task 2: Why `addClickCountRef` uses `useRef` instead of `useState`
`addClickCountRef` in `src/components/TaskForm.jsx` counts how many times the user clicks **Add** and logs that count to the Console. Because this counter is never rendered in the JSX, storing it in `useRef` preserves its value across renders while mutating `.current` without triggering an extra component re-render on every click.

### Task 4: Custom Hooks Summary
- **`useLocalStorage`**: Solves persisting client preferences across reloads with safe JSON parsing/fallback, and is used by `ThemeProvider` (theme) and `TaskExplorer` (last selected priority filter).
- **`useDebounce`**: Solves avoiding expensive filtering on every keystroke by waiting for a pause in typing, and is used by `TaskExplorer` for the 5,000-task search bar.
- **`useOnlineStatus`**: Solves detecting network loss in real time with proper listener cleanup, and is used by `OfflineBanner` to display the red `You are offline` banner.
- **`useKeyPress`**: Solves attaching a clean global keyboard shortcut (`N`) without hijacking typing inside inputs, and is used by `TaskForm` to focus the new task input.

### Task 5: React DevTools Highlight Updates Observation
When **Highlight updates when components render** is enabled in React DevTools and the theme is toggled, only `ThemeToggle` highlights and re-renders. Because `ThemeContext` is consumed exclusively inside `ThemeToggle`, and `TasksProvider` / `ToastProvider` memoize their values and pass stable `useCallback` handlers to `React.memo(TaskItem)`, none of the `TaskItem` rows flash when unrelated theme state or toast state changes.

---

## Reflection Questions

1. **Why can Hooks not be called inside conditions or loops? What does React rely on?**
   React tracks Hook state and effects across renders using a strict call order (an internal linked list / array indexed by the sequence in which Hooks are invoked). Calling a Hook conditionally or inside a loop shifts that call order between renders, causing React to mismatch state slots and throw Hook-order errors.

2. **What is the cleanup function of `useEffect`, and when does it run? Give an example of a bug that appears without it.**
   The cleanup function is the function optionally returned from `useEffect`; React runs it before re-running the effect on dependency changes and when the component unmounts. Without clearing a `setInterval` in `ClockWidget`, hiding the clock leaves background intervals running forever, leaking memory and attempting updates on an unmounted component.

3. **What is the difference between `useRef` and `useState`? When would you choose a ref?**
   Updating `useState` schedules a component re-render and provides an immutable snapshot for that render, whereas mutating `ref.current` updates synchronously without causing a re-render. Choose `useRef` when referencing DOM elements (focus management), holding timer IDs for cleanup, or keeping non-visual counters across renders.

4. **When are `useMemo` and `useCallback` not worth using? Why does `React.memo` sometimes not prevent a re-render?**
   They add extra comparison and closure overhead that is unnecessary for cheap calculations or components that rarely re-render. `React.memo` still re-renders if any prop receives a new reference each render (such as an inline object or un-memoized callback), if internal state changes, or if a context consumed inside the memoized component updates.

5. **When do you prefer `useReducer` to `useState`? Why must a reducer be pure?**
   `useReducer` is preferable when multiple actions update a complex state structure (such as adding, toggling, editing, deleting, and clearing tasks) and you want predictable, centralized transitions. A reducer must be pure—returning a new state without mutating inputs or running side effects—so React can reliably detect changes via reference equality and safely replay renders in Strict Mode.

6. **What is prop drilling, and how does Context solve it? Why do all consumers re-render when the context value changes, and how do you limit this?**
   Prop drilling is passing data through intermediate components that do not need it just to reach deeply nested children; Context lets providers share values directly with any descendant via `useContext`. Every consumer re-renders whenever the provider's `value` fails `Object.is` equality, which we limit by memoizing `value` with `useMemo`, splitting independent contexts (Theme, Toast, Tasks), and keeping unstable state out of action-only contexts.
