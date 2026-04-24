import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Briefcase,
  Building2,
  ClipboardList,
  TrendingUp,
  Users,
} from "lucide-react";
import { SectionLoader } from "../../components/LoadingSpinner";
import { StatusBadge } from "../../components/StatusBadge";
import {
  useDashboardStats,
  useListAllResults,
  useListApplicationsByInternship,
  useListCompanies,
  useListExams,
  useListInternships,
  useListStudents,
} from "../../hooks/useBackend";
import type { InternshipId } from "../../types";

function StatCard({
  icon: Icon,
  label,
  value,
  color,
  to,
  ocid,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  color: string;
  to: string;
  ocid: string;
}) {
  return (
    <Link
      to={to}
      className="card-elevated p-5 flex items-center gap-4 hover:shadow-md transition-smooth group"
      data-ocid={ocid}
    >
      <div
        className={`h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0 ${color} group-hover:scale-105 transition-transform duration-200`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-2xl font-bold font-display text-foreground">
          {value}
        </p>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </Link>
  );
}

function RecentApplicationsForInternship({
  internshipId,
  internshipTitle,
  studentMap,
  maxRows,
}: {
  internshipId: InternshipId;
  internshipTitle: string;
  studentMap: Map<string, { name: string; email: string }>;
  maxRows: number;
}) {
  const { data: apps = [] } = useListApplicationsByInternship(internshipId);
  if (apps.length === 0) return null;
  const slice = apps.slice(0, maxRows);
  return (
    <>
      {slice.map((app, i) => {
        const student = studentMap.get(app.studentId.toString());
        const applied = new Date(Number(app.appliedAt) / 1_000_000);
        return (
          <tr
            key={app.id.toString()}
            className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
            data-ocid={`admin-dashboard.recent-app.item.${i + 1}`}
          >
            <td className="px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary flex-shrink-0">
                  {student?.name?.charAt(0).toUpperCase() ?? "?"}
                </div>
                <span className="font-medium text-foreground truncate">
                  {student?.name ?? "Unknown"}
                </span>
              </div>
            </td>
            <td className="px-5 py-3.5 text-muted-foreground hidden sm:table-cell truncate max-w-[180px]">
              {internshipTitle}
            </td>
            <td className="px-5 py-3.5">
              <StatusBadge status={app.status} />
            </td>
            <td className="px-5 py-3.5 text-muted-foreground text-xs hidden lg:table-cell">
              {applied.toLocaleDateString("en-IN", {
                month: "short",
                day: "numeric",
              })}
            </td>
          </tr>
        );
      })}
    </>
  );
}

export default function AdminDashboard() {
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: students = [] } = useListStudents();
  const { data: internships = [] } = useListInternships();
  const { data: companies = [] } = useListCompanies();
  const { data: exams = [] } = useListExams();
  const { data: results = [] } = useListAllResults();

  const studentMap = new Map(
    students.map((s) => [
      s.userId.toString(),
      { name: s.name, email: s.email },
    ]),
  );
  const activeExams = exams.filter((e) => e.isActive).length;
  const recentInternships = internships.slice(0, 3);

  if (statsLoading) return <SectionLoader />;

  return (
    <div
      className="p-6 max-w-7xl mx-auto space-y-8"
      data-ocid="admin-dashboard.page"
    >
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Admin Dashboard
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Overview of the internship and examination platform.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Users}
          label="Total Students"
          value={students.length}
          color="bg-primary/10 text-primary"
          to="/admin/students"
          ocid="admin-dashboard.stat.students"
        />
        <StatCard
          icon={Briefcase}
          label="Total Internships"
          value={internships.length}
          color="bg-warning/15 text-warning"
          to="/admin/internships"
          ocid="admin-dashboard.stat.internships"
        />
        <StatCard
          icon={ClipboardList}
          label="Pending Applications"
          value={stats?.pendingApplications?.toString() ?? "0"}
          color="bg-destructive/10 text-destructive"
          to="/admin/applications"
          ocid="admin-dashboard.stat.pending"
        />
        <StatCard
          icon={BookOpen}
          label="Total Exams"
          value={exams.length}
          color="bg-success/15 text-success"
          to="/admin/exams"
          ocid="admin-dashboard.stat.exams"
        />
      </div>

      {/* Middle row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent applications */}
        <div className="lg:col-span-2 card-elevated overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h2 className="font-display font-semibold text-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              Recent Applications
            </h2>
            <Link
              to="/admin/applications"
              className="text-xs text-primary hover:underline"
              data-ocid="admin-dashboard.all_apps_link"
            >
              Manage all →
            </Link>
          </div>
          {recentInternships.length === 0 ? (
            <div className="px-5 py-8 text-center text-sm text-muted-foreground">
              No internships posted yet.
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/30 border-b border-border">
                  <th className="text-left px-5 py-2.5 font-semibold text-muted-foreground">
                    Applicant
                  </th>
                  <th className="text-left px-5 py-2.5 font-semibold text-muted-foreground hidden sm:table-cell">
                    Internship
                  </th>
                  <th className="text-left px-5 py-2.5 font-semibold text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left px-5 py-2.5 font-semibold text-muted-foreground hidden lg:table-cell">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentInternships.map((internship) => (
                  <RecentApplicationsForInternship
                    key={internship.id.toString()}
                    internshipId={internship.id}
                    internshipTitle={internship.title}
                    studentMap={studentMap}
                    maxRows={2}
                  />
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Quick actions */}
        <div className="card-elevated p-5 space-y-3">
          <h2 className="font-display font-semibold text-foreground mb-1">
            Quick Actions
          </h2>
          {[
            { label: "Add Company", to: "/admin/companies", icon: Building2 },
            {
              label: "Post Internship",
              to: "/admin/internships",
              icon: Briefcase,
            },
            { label: "Create Exam", to: "/admin/exams", icon: BookOpen },
            { label: "View Students", to: "/admin/students", icon: Users },
          ].map(({ label, to, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center justify-between px-3 py-2.5 rounded-lg border border-border hover:bg-muted/40 text-sm font-medium text-foreground transition-smooth group"
              data-ocid={`admin-dashboard.quick.${label.toLowerCase().replace(/\s/g, "-")}`}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                {label}
              </span>
              <span className="text-muted-foreground group-hover:translate-x-0.5 transition-transform">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom row: company count + exam activity */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="card-elevated p-5 flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
            <Building2 className="h-5 w-5 text-secondary-foreground" />
          </div>
          <div>
            <p className="text-2xl font-bold font-display text-foreground">
              {companies.length}
            </p>
            <p className="text-sm text-muted-foreground">
              Companies registered
            </p>
          </div>
        </div>
        <div className="card-elevated p-5 flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-success/15 flex items-center justify-center flex-shrink-0">
            <BookOpen className="h-5 w-5 text-success" />
          </div>
          <div>
            <p className="text-2xl font-bold font-display text-foreground">
              {activeExams}
            </p>
            <p className="text-sm text-muted-foreground">Active exams</p>
          </div>
        </div>
        <div className="card-elevated p-5 flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-warning/15 flex items-center justify-center flex-shrink-0">
            <ClipboardList className="h-5 w-5 text-warning" />
          </div>
          <div>
            <p className="text-2xl font-bold font-display text-foreground">
              {results.length}
            </p>
            <p className="text-sm text-muted-foreground">
              Exam results recorded
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
