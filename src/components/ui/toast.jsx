import { useState, useCallback, useEffect, createContext, useContext, useRef } from "react";
import { X, AlertCircle } from "lucide-react";


const TOAST_SHADOW =
  "0px 0px 0px 1px rgba(51,51,51,0.04), 0px 4px 8px 0px rgba(0,0,0,0.08), 0px 2px 4px -2px rgba(0,0,0,0.16)";

const ToastContext = createContext(null);

export function useToast() {
  return useContext(ToastContext);
}

function SpinningCheckbox({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`}>
      <rect
        x="3" y="3" width="18" height="18" rx="3"
        stroke="white" strokeOpacity="0.2"
        strokeWidth="2" fill="none"
      />
      <rect
        x="3" y="3" width="18" height="18" rx="3"
        stroke="white"
        strokeWidth="2"
        fill="none"
        strokeDasharray="14 58"
        strokeLinecap="round"
        pathLength="72"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="0" to="-72"
          dur="1s"
          repeatCount="indefinite"
        />
      </rect>
    </svg>
  );
}

function CheckboxStrike({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${className} shrink-0`}>
      <rect
        x="3" y="3" width="18" height="18" rx="3"
        stroke="white"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M8 12.5l2.5 3 5.5-6.5"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        strokeDasharray="20"
        strokeDashoffset="20"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="20" to="0"
          dur="0.15s"
          fill="freeze"
          calcMode="spline"
          keySplines="0 0 0.2 1"
        />
      </path>
    </svg>
  );
}

const STYLE_MAP = {
  loading: {
    icon: <SpinningCheckbox className="h-5 w-5" />,
  },
  success: {
    icon: <CheckboxStrike className="h-5 w-5" />,
  },
  error: {
    icon: <AlertCircle className="h-5 w-5 shrink-0 text-white" />,
  },
};

const BG_COLORS = {
  loading: "#334155",
  success: "#059669",
  error: "#dc2626",
};

const FLASH_COLOR = "#34d399";

function Toast({ toast, onDismiss }) {
  const style = STYLE_MAP[toast.type];
  const [entered, setEntered] = useState(!toast.enterDelay);
  const [flashing, setFlashing] = useState(false);
  const prevTypeRef = useRef(toast.type);

  useEffect(() => {
    if (toast.enterDelay) {
      const timer = setTimeout(() => setEntered(true), toast.enterDelay);
      return () => clearTimeout(timer);
    }
  }, [toast.enterDelay]);

  useEffect(() => {
    if (prevTypeRef.current === "loading" && toast.type === "success") {
      setFlashing(true);
      const timer = setTimeout(() => setFlashing(false), 600);
      return () => clearTimeout(timer);
    }
    prevTypeRef.current = toast.type;
  }, [toast.type]);

  const isVisible = entered && !toast.exiting;

  const bgColor = flashing ? FLASH_COLOR : BG_COLORS[toast.type];

  return (
    <div
      className="flex items-center gap-[10px] rounded-lg px-[16px] py-[12px]"
      style={{
        backgroundColor: bgColor,
        boxShadow: flashing
          ? `${TOAST_SHADOW}, 0px 0px 20px 0px rgba(52, 211, 153, 0.4)`
          : TOAST_SHADOW,
        minWidth: "320px",
        maxWidth: "420px",
        transform: isVisible
          ? flashing ? "translateX(0) scale(1.03)" : "translateX(0) scale(1)"
          : toast.exiting
            ? "translateX(calc(100% + 24px))"
            : "translateX(20px) translateY(8px)",
        opacity: isVisible ? 1 : 0,
        transition: toast.exiting
          ? "transform 350ms cubic-bezier(0.55, 0, 1, 0.45), opacity 350ms ease-in"
          : "transform 400ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease-out, background-color 600ms ease-out, box-shadow 600ms ease-out",
      }}
    >
      {toast.type === "success" ? style.icon : (toast.icon || style.icon)}
      <span className="flex-1 text-sm font-medium leading-[21px] text-white">
        {toast.message}
      </span>
      <button
        onClick={() => onDismiss(toast.id)}
        className="shrink-0 text-white/60 hover:text-white"
      >
        <X className="h-3 w-3" />
      </button>
    </div>
  );
}

let toastId = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const toastsRef = useRef([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, exiting: true } : t)));
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
      toastsRef.current = toastsRef.current.filter((t) => t.id !== id);
    }, 400);
  }, []);

  const addToast = useCallback(({ message, type = "loading", duration, icon, enterDelay }) => {
    const id = ++toastId;
    const toast = { id, message, type, icon, enterDelay, exiting: false };
    setToasts((prev) => [...prev, toast]);
    toastsRef.current = [...toastsRef.current, toast];

    if (duration) {
      setTimeout(() => dismiss(id), duration);
    }

    return id;
  }, [dismiss]);

  const updateToast = useCallback((id, updates) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
    if (updates.duration) {
      setTimeout(() => dismiss(id), updates.duration);
    }
  }, [dismiss]);

  return (
    <ToastContext.Provider value={{ addToast, updateToast, dismiss }}>
      {children}
      <div className="fixed right-[24px] bottom-[24px] z-[100] flex flex-col-reverse gap-[8px]">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}
