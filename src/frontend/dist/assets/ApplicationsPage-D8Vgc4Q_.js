import { h as createLucideIcon, q as useListInternships, H as useListStudents, V as useUpdateApplicationStatus, r as reactExports, j as jsxRuntimeExports, A as ApplicationStatus, S as SectionLoader, K as ClipboardList, M as useListApplicationsByInternship, d as Button } from "./index-Dpc21FcZ.js";
import { S as StatusBadge } from "./StatusBadge-SH1v-jzM.js";
import { u as useToast, T as ToastContainer } from "./useToast-BczO7hgM.js";
import { C as ChevronRight } from "./chevron-right-DfEx_Zo-.js";
import "./info-xo3nZ1-R.js";
import "./triangle-alert-Bktyk-QD.js";
import "./circle-alert-DrBDwDy8.js";
import "./circle-check-big-o_E_Hqc6.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
const Funnel = createLucideIcon("funnel", __iconNode);
const STATUS_FILTERS = [
  { label: "All", value: "all" },
  { label: "Pending", value: ApplicationStatus.Pending },
  { label: "Shortlisted", value: ApplicationStatus.Shortlisted },
  { label: "Selected", value: ApplicationStatus.Selected },
  { label: "Rejected", value: ApplicationStatus.Rejected }
];
function ApplicationRow({
  app,
  index,
  studentMap,
  onStatus
}) {
  var _a;
  const student = studentMap.get(app.studentId.toString());
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      className: "border-b border-border last:border-0 hover:bg-muted/20 transition-colors",
      "data-ocid": `admin-applications.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-7 w-7 rounded-full bg-secondary flex items-center justify-center text-xs font-semibold text-secondary-foreground flex-shrink-0", children: ((_a = student == null ? void 0 : student.name) == null ? void 0 : _a.charAt(0).toUpperCase()) ?? "?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate", children: (student == null ? void 0 : student.name) ?? "Unknown" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: (student == null ? void 0 : student.email) ?? "" })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-right hidden sm:table-cell font-semibold text-foreground", children: (student == null ? void 0 : student.cgpa.toFixed(2)) ?? "—" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: app.status }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 justify-end", children: [
          app.status !== ApplicationStatus.Shortlisted && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              className: "text-xs h-7",
              onClick: () => onStatus(app.id, ApplicationStatus.Shortlisted),
              "data-ocid": `admin-applications.shortlist_button.${index + 1}`,
              children: "Shortlist"
            }
          ),
          app.status !== ApplicationStatus.Selected && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              size: "sm",
              className: "text-xs h-7",
              onClick: () => onStatus(app.id, ApplicationStatus.Selected),
              "data-ocid": `admin-applications.select_button.${index + 1}`,
              children: "Select"
            }
          ),
          app.status !== ApplicationStatus.Rejected && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "destructive",
              size: "sm",
              className: "text-xs h-7",
              onClick: () => onStatus(app.id, ApplicationStatus.Rejected),
              "data-ocid": `admin-applications.reject_button.${index + 1}`,
              children: "Reject"
            }
          )
        ] }) })
      ]
    }
  );
}
function InternshipApplications({
  internshipId,
  title,
  studentMap,
  statusFilter,
  onStatus
}) {
  const [open, setOpen] = reactExports.useState(false);
  const { data: apps = [], isLoading } = useListApplicationsByInternship(
    open ? internshipId : void 0
  );
  const visibleApps = reactExports.useMemo(
    () => statusFilter === "all" ? apps : apps.filter((a) => a.status === statusFilter),
    [apps, statusFilter]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: "w-full flex items-center justify-between px-5 py-4 hover:bg-muted/20 transition-colors text-left",
        onClick: () => setOpen((v) => !v),
        "data-ocid": `admin-applications.internship_toggle.${internshipId}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground truncate", children: title }),
            open && apps.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex-shrink-0", children: [
              "(",
              apps.length,
              " application",
              apps.length !== 1 ? "s" : "",
              ")"
            ] })
          ] }),
          open ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4 text-muted-foreground flex-shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 text-muted-foreground flex-shrink-0" })
        ]
      }
    ),
    open && (isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLoader, {}) : apps.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-4 text-sm text-muted-foreground border-t border-border pt-3", children: "No applications received for this internship." }) : visibleApps.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-4 text-sm text-muted-foreground border-t border-border pt-3", children: "No applications match the selected filter." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm border-t border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/40 border-b border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-2.5 font-semibold text-muted-foreground", children: "Student" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-5 py-2.5 font-semibold text-muted-foreground hidden sm:table-cell", children: "CGPA" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-2.5 font-semibold text-muted-foreground", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-5 py-2.5 font-semibold text-muted-foreground", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: visibleApps.map((app, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        ApplicationRow,
        {
          app,
          index: i,
          studentMap,
          onStatus
        },
        app.id.toString()
      )) })
    ] }))
  ] });
}
function AdminApplicationsPage() {
  const { data: internships = [], isLoading } = useListInternships();
  const { data: students = [] } = useListStudents();
  const updateStatus = useUpdateApplicationStatus();
  const { toasts, toast, removeToast } = useToast();
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const studentMap = reactExports.useMemo(
    () => new Map(
      students.map((s) => [
        s.userId.toString(),
        { name: s.name, email: s.email, cgpa: s.cgpa }
      ])
    ),
    [students]
  );
  const handleStatus = async (id, status) => {
    await updateStatus.mutateAsync({ id, status });
    toast.success("Status updated", `Application marked as ${status}`);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-5xl mx-auto space-y-6",
      "data-ocid": "admin-applications.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ToastContainer, { toasts, onRemove: removeToast }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-start justify-between gap-4 flex-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Applications" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Review and update applicant status per internship." })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "h-4 w-4 text-muted-foreground flex-shrink-0" }),
          STATUS_FILTERS.map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setStatusFilter(value),
              className: `px-3 py-1.5 rounded-lg text-xs font-medium border transition-smooth ${statusFilter === value ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border hover:bg-muted/40"}`,
              "data-ocid": `admin-applications.filter.${value === "all" ? "all" : value.toLowerCase()}`,
              children: label
            },
            value
          ))
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLoader, {}) : internships.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-20 gap-3",
            "data-ocid": "admin-applications.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-12 w-12 text-muted-foreground/50" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "No internships yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Create internship postings to receive applications." })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: internships.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          InternshipApplications,
          {
            internshipId: i.id,
            title: i.title,
            studentMap,
            statusFilter,
            onStatus: handleStatus
          },
          i.id.toString()
        )) })
      ]
    }
  );
}
export {
  AdminApplicationsPage as default
};
