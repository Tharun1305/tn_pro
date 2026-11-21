import { useState, useEffect, createContext, useContext, useCallback, memo } from "react";
import { CheckCircle2, AlertCircle, Info, Sparkles, X } from "lucide-react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(({ message, type = "success", duration = 3000 }) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 6);
    setToasts((prev) => [...prev, { id, message, type }]);

    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    }
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      {/* Toast Notification Container */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] inset-x-0 z-[120] pointer-events-none flex flex-col items-center gap-2 px-4"
      >
        {toasts.map(({ id, message, type }) => (
          <div
            key={id}
            role="status"
            className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-white/20 bg-[#0e1713]/90 px-4 py-2.5 text-xs font-medium text-bone shadow-[0_15px_35px_-5px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.25)] backdrop-blur-xl animate-scale-in"
          >
            {type === "success" && <CheckCircle2 size={15} className="shrink-0 text-emerald-400" />}
            {type === "error" && <AlertCircle size={15} className="shrink-0 text-rose-400" />}
            {type === "info" && <Info size={15} className="shrink-0 text-cyan-400" />}
            {type === "amber" && <Sparkles size={15} className="shrink-0 text-marigold" />}

            <span>{message}</span>

            <button
              type="button"
              onClick={() => removeToast(id)}
              aria-label="Dismiss notification"
              className="ml-1.5 grid size-4 place-items-center rounded-full text-bone/50 hover:text-white transition"
            >
              <X size={11} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    return {
      addToast: () => {},
      removeToast: () => {},
    };
  }
  return context;
}

export default memo(ToastProvider);
