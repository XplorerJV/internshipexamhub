import { AlertCircle, AlertTriangle, CheckCircle, Info, X } from "lucide-react";
import type { ToastMessage } from "../types";

interface ToastItemProps {
  toast: ToastMessage;
  onRemove: (id: string) => void;
}

const iconMap = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

const colorMap = {
  success: "border-l-4 border-l-[oklch(0.62_0.17_142)] bg-card",
  error: "border-l-4 border-l-destructive bg-card",
  warning: "border-l-4 border-l-[oklch(0.65_0.18_56)] bg-card",
  info: "border-l-4 border-l-primary bg-card",
};

const iconColorMap = {
  success: "text-[oklch(0.62_0.17_142)]",
  error: "text-destructive",
  warning: "text-[oklch(0.65_0.18_56)]",
  info: "text-primary",
};

function ToastItem({ toast, onRemove }: ToastItemProps) {
  const Icon = iconMap[toast.type];
  return (
    <div
      className={`flex items-start gap-3 p-4 rounded-lg shadow-lg border border-border min-w-[300px] max-w-sm ${colorMap[toast.type]} animate-in slide-in-from-right duration-300`}
      role="alert"
      data-ocid="toast"
    >
      <Icon
        className={`h-5 w-5 flex-shrink-0 mt-0.5 ${iconColorMap[toast.type]}`}
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground font-display">
          {toast.title}
        </p>
        {toast.description && (
          <p className="text-xs text-muted-foreground mt-0.5">
            {toast.description}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={() => onRemove(toast.id)}
        className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
        aria-label="Dismiss notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  if (toasts.length === 0) return null;
  return (
    <div
      className="fixed top-4 right-4 z-[100] flex flex-col gap-2"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onRemove={onRemove} />
      ))}
    </div>
  );
}
