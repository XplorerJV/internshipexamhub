import { ApplicationStatus } from "../types";

interface StatusBadgeProps {
  status: ApplicationStatus;
  className?: string;
}

const statusConfig: Record<
  ApplicationStatus,
  { label: string; className: string }
> = {
  [ApplicationStatus.Pending]: {
    label: "Pending",
    className: "status-badge status-pending",
  },
  [ApplicationStatus.Shortlisted]: {
    label: "Shortlisted",
    className: "status-badge status-warning",
  },
  [ApplicationStatus.Selected]: {
    label: "Selected",
    className: "status-badge status-success",
  },
  [ApplicationStatus.Rejected]: {
    label: "Rejected",
    className: "status-badge status-destructive",
  },
};

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const config = statusConfig[status] ?? {
    label: status,
    className: "status-badge status-pending",
  };
  return (
    <span className={`${config.className} ${className}`}>{config.label}</span>
  );
}
