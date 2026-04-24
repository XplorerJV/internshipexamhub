import { G as useDashboardStats, H as useListStudents, q as useListInternships, m as useListCompanies, t as useListExams, J as useListAllResults, j as jsxRuntimeExports, S as SectionLoader, o as Users, e as Briefcase, K as ClipboardList, g as BookOpen, L as Link, s as Building2, M as useListApplicationsByInternship } from "./index-Dpc21FcZ.js";
import { S as StatusBadge } from "./StatusBadge-SH1v-jzM.js";
import { T as TrendingUp } from "./trending-up-BCFsR7bp.js";
function StatCard({
  icon: Icon,
  label,
  value,
  color,
  to,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to,
      className: "card-elevated p-5 flex items-center gap-4 hover:shadow-md transition-smooth group",
      "data-ocid": ocid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0 ${color} group-hover:scale-105 transition-transform duration-200`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: label })
        ] })
      ]
    }
  );
}
function RecentApplicationsForInternship({
  internshipId,
  internshipTitle,
  studentMap,
  maxRows
}) {
  const { data: apps = [] } = useListApplicationsByInternship(internshipId);
  if (apps.length === 0) return null;
  const slice = apps.slice(0, maxRows);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: slice.map((app, i) => {
    var _a;
    const student = studentMap.get(app.studentId.toString());
    const applied = new Date(Number(app.appliedAt) / 1e6);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "tr",
      {
        className: "border-b border-border last:border-0 hover:bg-muted/20 transition-colors",
        "data-ocid": `admin-dashboard.recent-app.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary flex-shrink-0", children: ((_a = student == null ? void 0 : student.name) == null ? void 0 : _a.charAt(0).toUpperCase()) ?? "?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground truncate", children: (student == null ? void 0 : student.name) ?? "Unknown" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-muted-foreground hidden sm:table-cell truncate max-w-[180px]", children: internshipTitle }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: app.status }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-muted-foreground text-xs hidden lg:table-cell", children: applied.toLocaleDateString("en-IN", {
            month: "short",
            day: "numeric"
          }) })
        ]
      },
      app.id.toString()
    );
  }) });
}
function AdminDashboard() {
  var _a;
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: students = [] } = useListStudents();
  const { data: internships = [] } = useListInternships();
  const { data: companies = [] } = useListCompanies();
  const { data: exams = [] } = useListExams();
  const { data: results = [] } = useListAllResults();
  const studentMap = new Map(
    students.map((s) => [
      s.userId.toString(),
      { name: s.name, email: s.email }
    ])
  );
  const activeExams = exams.filter((e) => e.isActive).length;
  const recentInternships = internships.slice(0, 3);
  if (statsLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLoader, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-7xl mx-auto space-y-8",
      "data-ocid": "admin-dashboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Admin Dashboard" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Overview of the internship and examination platform." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: Users,
              label: "Total Students",
              value: students.length,
              color: "bg-primary/10 text-primary",
              to: "/admin/students",
              ocid: "admin-dashboard.stat.students"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: Briefcase,
              label: "Total Internships",
              value: internships.length,
              color: "bg-warning/15 text-warning",
              to: "/admin/internships",
              ocid: "admin-dashboard.stat.internships"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: ClipboardList,
              label: "Pending Applications",
              value: ((_a = stats == null ? void 0 : stats.pendingApplications) == null ? void 0 : _a.toString()) ?? "0",
              color: "bg-destructive/10 text-destructive",
              to: "/admin/applications",
              ocid: "admin-dashboard.stat.pending"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: BookOpen,
              label: "Total Exams",
              value: exams.length,
              color: "bg-success/15 text-success",
              to: "/admin/exams",
              ocid: "admin-dashboard.stat.exams"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 card-elevated overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold text-foreground flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4 text-muted-foreground" }),
                "Recent Applications"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/admin/applications",
                  className: "text-xs text-primary hover:underline",
                  "data-ocid": "admin-dashboard.all_apps_link",
                  children: "Manage all →"
                }
              )
            ] }),
            recentInternships.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-8 text-center text-sm text-muted-foreground", children: "No internships posted yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/30 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-2.5 font-semibold text-muted-foreground", children: "Applicant" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-2.5 font-semibold text-muted-foreground hidden sm:table-cell", children: "Internship" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-2.5 font-semibold text-muted-foreground", children: "Status" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-2.5 font-semibold text-muted-foreground hidden lg:table-cell", children: "Date" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: recentInternships.map((internship) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                RecentApplicationsForInternship,
                {
                  internshipId: internship.id,
                  internshipTitle: internship.title,
                  studentMap,
                  maxRows: 2
                },
                internship.id.toString()
              )) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated p-5 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground mb-1", children: "Quick Actions" }),
            [
              { label: "Add Company", to: "/admin/companies", icon: Building2 },
              {
                label: "Post Internship",
                to: "/admin/internships",
                icon: Briefcase
              },
              { label: "Create Exam", to: "/admin/exams", icon: BookOpen },
              { label: "View Students", to: "/admin/students", icon: Users }
            ].map(({ label, to, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to,
                className: "flex items-center justify-between px-3 py-2.5 rounded-lg border border-border hover:bg-muted/40 text-sm font-medium text-foreground transition-smooth group",
                "data-ocid": `admin-dashboard.quick.${label.toLowerCase().replace(/\s/g, "-")}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" }),
                    label
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground group-hover:translate-x-0.5 transition-transform", children: "→" })
                ]
              },
              to
            ))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated p-5 flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-5 w-5 text-secondary-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: companies.length }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Companies registered" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated p-5 flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-success/15 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-5 w-5 text-success" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: activeExams }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Active exams" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated p-5 flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-warning/15 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-5 w-5 text-warning" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: results.length }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Exam results recorded" })
            ] })
          ] })
        ] })
      ]
    }
  );
}
export {
  AdminDashboard as default
};
