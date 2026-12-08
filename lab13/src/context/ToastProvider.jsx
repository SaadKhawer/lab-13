import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ToastContext } from './toastContext';

const TOAST_DURATION_MS = 3000;

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextIdRef = useRef(1);
  const timersRef = useRef(new Set());

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message) => {
      const id = nextIdRef.current++;
      setToasts((current) => [...current, { id, message }]);

      const timerId = setTimeout(() => {
        timersRef.current.delete(timerId);
        dismiss(id);
      }, TOAST_DURATION_MS);

      timersRef.current.add(timerId);
    },
    [dismiss],
  );

  useEffect(() => {
    const runningTimers = timersRef.current;
    return () => {
      runningTimers.forEach((timerId) => clearTimeout(timerId));
      runningTimers.clear();
    };
  }, []);

  // Only expose stable showToast so consumers do not re-render when toasts update.
  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-list" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className="toast" role="status">
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export default ToastProvider;
