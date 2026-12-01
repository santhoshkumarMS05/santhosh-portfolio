import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';

const ToastContext = createContext(() => {});

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timer = useRef();

  const show = useCallback((message) => {
    clearTimeout(timer.current);
    setToast({ id: Date.now(), message });
    timer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex justify-center px-4"
      >
        {toast && (
          <div
            key={toast.id}
            className="glass flex items-center gap-2.5 rounded-full py-2.5 pl-2.5 pr-4 text-sm font-medium shadow-xl shadow-black/20 motion-safe:animate-toast"
          >
            <span className="grid size-6 place-items-center rounded-full bg-gradient-to-br from-accent to-cool text-white">
              <Check className="size-3.5" strokeWidth={3} aria-hidden />
            </span>
            {toast.message}
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
