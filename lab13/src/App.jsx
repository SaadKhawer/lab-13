import BackToTop from './components/BackToTop';
import DocumentTitleSync from './components/DocumentTitleSync';
import Header from './components/Header';
import OfflineBanner from './components/OfflineBanner';
import TaskExplorer from './components/TaskExplorer';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';
import TasksProvider from './context/TasksProvider';
import ThemeProvider from './context/ThemeProvider';
import ToastProvider from './context/ToastProvider';

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <TasksProvider>
          <DocumentTitleSync />
          <OfflineBanner />
          <Header />

          <main className="main">
            <TaskStats />
            <TaskForm />
            <TaskList />
            <TaskExplorer />
          </main>

          <BackToTop />
        </TasksProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
