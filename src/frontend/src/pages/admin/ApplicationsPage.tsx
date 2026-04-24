import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight, ClipboardList, Filter } from "lucide-react";
import { useMemo, useState } from "react";
import { SectionLoader } from "../../components/LoadingSpinner";
import { StatusBadge } from "../../components/StatusBadge";
import { ToastContainer } from "../../components/Toast";
import {
  useListApplicationsByInternship,
  useListInternships,
  useListStudents,
  useUpdateApplicationStatus,
} from "../../hooks/useBackend";
import { useToast } from "../../hooks/useToast";
import { ApplicationStatus } from "../../types";
import type { InternshipId } from "../../types";

const STATUS_FILTERS = [
  { label: "All", value: "all" as const },
  { label: "Pending", value: ApplicationStatus.Pending },
  { label: "Shortlisted", value: ApplicationStatus.Shortlisted },
  { label: "Selected", value: ApplicationStatus.Selected },
  { label: "Rejected", value: ApplicationStatus.Rejected },
] as const;

type FilterValue = "all" | ApplicationStatus;

function ApplicationRow({
  app,
  index,
  studentMap,
  onStatus,
}: {
  app: {
    id: bigint;
    studentId: { toString: () => string };
    status: ApplicationStatus;
    appliedAt: bigint;
  };
  index: number;
  studentMap: Map<string, { name: string; email: string; cgpa: number }>;
  onStatus: (id: bigint, s: ApplicationStatus) => void;
}) {
  const student = studentMap.get(app.studentId.toString());
  return (
    <tr
      className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
      data-ocid={`admin-applications.item.${index + 1}`}
    >
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-full bg-secondary flex items-center justify-center text-xs font-semibold text-secondary-foreground flex-shrink-0">
            {student?.name?.charAt(0).toUpperCase() ?? "?"}
          </div>
          <div className="min-w-0">
            <p className="font-medium text-foreground truncate">
              {student?.name ?? "Unknown"}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {student?.email ?? ""}
            </p>
          </div>
        </div>
      </td>
      <td className="px-5 py-3.5 text-right hidden sm:table-cell font-semibold text-foreground">
        {student?.cgpa.toFixed(2) ?? "—"}
      </td>
      <td className="px-5 py-3.5">
        <StatusBadge status={app.status} />
      </td>
      <td className="px-5 py-3.5">
        <div className="flex flex-wrap gap-1.5 justify-end">
          {app.status !== ApplicationStatus.Shortlisted && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="text-xs h-7"
              onClick={() => onStatus(app.id, ApplicationStatus.Shortlisted)}
              data-ocid={`admin-applications.shortlist_button.${index + 1}`}
            >
              Shortlist
            </Button>
          )}
          {app.status !== ApplicationStatus.Selected && (
            <Button
              type="button"
              size="sm"
              className="text-xs h-7"
              onClick={() => onStatus(app.id, ApplicationStatus.Selected)}
              data-ocid={`admin-applications.select_button.${index + 1}`}
            >
              Select
            </Button>
          )}
          {app.status !== ApplicationStatus.Rejected && (
            <Button
              type="button"
              variant="destructive"
              size="sm"
              className="text-xs h-7"
              onClick={() => onStatus(app.id, ApplicationStatus.Rejected)}
              data-ocid={`admin-applications.reject_button.${index + 1}`}
            >
              Reject
            </Button>
          )}
        </div>
      </td>
    </tr>
  );
}

function InternshipApplications({
  internshipId,
  title,
  studentMap,
  statusFilter,
  onStatus,
}: {
  internshipId: InternshipId;
  title: string;
  studentMap: Map<string, { name: string; email: string; cgpa: number }>;
  statusFilter: FilterValue;
  onStatus: (id: bigint, s: ApplicationStatus) => void;
}) {
  const [open, setOpen] = useState(false);
  const { data: apps = [], isLoading } = useListApplicationsByInternship(
    open ? internshipId : undefined,
  );

  const visibleApps = useMemo(
    () =>
      statusFilter === "all"
        ? apps
        : apps.filter((a) => a.status === statusFilter),
    [apps, statusFilter],
  );

  return (
    <div className="card-elevated overflow-hidden">
      <button
        type="button"
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-muted/20 transition-colors text-left"
        onClick={() => setOpen((v) => !v)}
        data-ocid={`admin-applications.internship_toggle.${internshipId}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-display font-semibold text-foreground truncate">
            {title}
          </span>
          {open && apps.length > 0 && (
            <span className="text-xs text-muted-foreground flex-shrink-0">
              ({apps.length} application{apps.length !== 1 ? "s" : ""})
            </span>
          )}
        </div>
        {open ? (
          <ChevronDown className="h-4 w-4 text-muted-foreground flex-shrink-0" />
        ) : (
          <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
        )}
      </button>
      {open &&
        (isLoading ? (
          <SectionLoader />
        ) : apps.length === 0 ? (
          <div className="px-5 pb-4 text-sm text-muted-foreground border-t border-border pt-3">
            No applications received for this internship.
          </div>
        ) : visibleApps.length === 0 ? (
          <div className="px-5 pb-4 text-sm text-muted-foreground border-t border-border pt-3">
            No applications match the selected filter.
          </div>
        ) : (
          <table className="w-full text-sm border-t border-border">
            <thead>
              <tr className="bg-muted/40 border-b border-border">
                <th className="text-left px-5 py-2.5 font-semibold text-muted-foreground">
                  Student
                </th>
                <th className="text-right px-5 py-2.5 font-semibold text-muted-foreground hidden sm:table-cell">
                  CGPA
                </th>
                <th className="text-left px-5 py-2.5 font-semibold text-muted-foreground">
                  Status
                </th>
                <th className="text-right px-5 py-2.5 font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleApps.map((app, i) => (
                <ApplicationRow
                  key={app.id.toString()}
                  app={app}
                  index={i}
                  studentMap={studentMap}
                  onStatus={onStatus}
                />
              ))}
            </tbody>
          </table>
        ))}
    </div>
  );
}

export default function AdminApplicationsPage() {
  const { data: internships = [], isLoading } = useListInternships();
  const { data: students = [] } = useListStudents();
  const updateStatus = useUpdateApplicationStatus();
  const { toasts, toast, removeToast } = useToast();
  const [statusFilter, setStatusFilter] = useState<FilterValue>("all");

  const studentMap = useMemo(
    () =>
      new Map(
        students.map((s) => [
          s.userId.toString(),
          { name: s.name, email: s.email, cgpa: s.cgpa },
        ]),
      ),
    [students],
  );

  const handleStatus = async (id: bigint, status: ApplicationStatus) => {
    await updateStatus.mutateAsync({ id, status });
    toast.success("Status updated", `Application marked as ${status}`);
  };

  return (
    <div
      className="p-6 max-w-5xl mx-auto space-y-6"
      data-ocid="admin-applications.page"
    >
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Applications
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Review and update applicant status per internship.
          </p>
        </div>
      </div>

      {/* Status filter */}
      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="h-4 w-4 text-muted-foreground flex-shrink-0" />
        {STATUS_FILTERS.map(({ label, value }) => (
          <button
            type="button"
            key={value}
            onClick={() => setStatusFilter(value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-smooth ${
              statusFilter === value
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-foreground border-border hover:bg-muted/40"
            }`}
            data-ocid={`admin-applications.filter.${value === "all" ? "all" : value.toLowerCase()}`}
          >
            {label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <SectionLoader />
      ) : internships.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 gap-3"
          data-ocid="admin-applications.empty_state"
        >
          <ClipboardList className="h-12 w-12 text-muted-foreground/50" />
          <h3 className="font-display font-semibold text-foreground">
            No internships yet
          </h3>
          <p className="text-sm text-muted-foreground">
            Create internship postings to receive applications.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {internships.map((i) => (
            <InternshipApplications
              key={i.id.toString()}
              internshipId={i.id}
              title={i.title}
              studentMap={studentMap}
              statusFilter={statusFilter}
              onStatus={handleStatus}
            />
          ))}
        </div>
      )}
    </div>
  );
}
