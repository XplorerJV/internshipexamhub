import { j as jsxRuntimeExports, A as ApplicationStatus } from "./index-Dpc21FcZ.js";
const statusConfig = {
  [ApplicationStatus.Pending]: {
    label: "Pending",
    className: "status-badge status-pending"
  },
  [ApplicationStatus.Shortlisted]: {
    label: "Shortlisted",
    className: "status-badge status-warning"
  },
  [ApplicationStatus.Selected]: {
    label: "Selected",
    className: "status-badge status-success"
  },
  [ApplicationStatus.Rejected]: {
    label: "Rejected",
    className: "status-badge status-destructive"
  }
};
function StatusBadge({ status, className = "" }) {
  const config = statusConfig[status] ?? {
    label: status,
    className: "status-badge status-pending"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `${config.className} ${className}`, children: config.label });
}
export {
  StatusBadge as S
};
