import { h as createLucideIcon, j as jsxRuntimeExports, r as reactExports } from "./index-Dpc21FcZ.js";
import { I as Info } from "./info-xo3nZ1-R.js";
import { T as TriangleAlert } from "./triangle-alert-Bktyk-QD.js";
import { C as CircleAlert } from "./circle-alert-DrBDwDy8.js";
import { C as CircleCheckBig } from "./circle-check-big-o_E_Hqc6.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
const iconMap = {
  success: CircleCheckBig,
  error: CircleAlert,
  warning: TriangleAlert,
  info: Info
};
const colorMap = {
  success: "border-l-4 border-l-[oklch(0.62_0.17_142)] bg-card",
  error: "border-l-4 border-l-destructive bg-card",
  warning: "border-l-4 border-l-[oklch(0.65_0.18_56)] bg-card",
  info: "border-l-4 border-l-primary bg-card"
};
const iconColorMap = {
  success: "text-[oklch(0.62_0.17_142)]",
  error: "text-destructive",
  warning: "text-[oklch(0.65_0.18_56)]",
  info: "text-primary"
};
function ToastItem({ toast, onRemove }) {
  const Icon = iconMap[toast.type];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex items-start gap-3 p-4 rounded-lg shadow-lg border border-border min-w-[300px] max-w-sm ${colorMap[toast.type]} animate-in slide-in-from-right duration-300`,
      role: "alert",
      "data-ocid": "toast",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Icon,
          {
            className: `h-5 w-5 flex-shrink-0 mt-0.5 ${iconColorMap[toast.type]}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground font-display", children: toast.title }),
          toast.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: toast.description })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onRemove(toast.id),
            className: "text-muted-foreground hover:text-foreground transition-colors flex-shrink-0",
            "aria-label": "Dismiss notification",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
          }
        )
      ]
    }
  );
}
function ToastContainer({ toasts, onRemove }) {
  if (toasts.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed top-4 right-4 z-[100] flex flex-col gap-2",
      "aria-live": "polite",
      "aria-atomic": "true",
      children: toasts.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(ToastItem, { toast: t, onRemove }, t.id))
    }
  );
}
let toastIdCounter = 0;
function useToast() {
  const [toasts, setToasts] = reactExports.useState([]);
  const addToast = reactExports.useCallback(
    (type, title, description, duration = 4500) => {
      const id = `toast-${++toastIdCounter}`;
      const toast2 = { id, type, title, description };
      setToasts((prev) => [...prev, toast2]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    },
    []
  );
  const removeToast = reactExports.useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);
  const toast = {
    success: (title, description) => addToast("success", title, description),
    error: (title, description) => addToast("error", title, description),
    warning: (title, description) => addToast("warning", title, description),
    info: (title, description) => addToast("info", title, description)
  };
  return { toasts, toast, removeToast };
}
export {
  ToastContainer as T,
  useToast as u
};
