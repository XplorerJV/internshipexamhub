import { u as useAuth, a as useListMyApplications, b as useListEligibleInternships, c as useListMyExamResults, A as ApplicationStatus, j as jsxRuntimeExports, B as Badge, d as Button, L as Link, e as Briefcase, F as FileText, f as Award, S as SectionLoader, g as BookOpen } from "./index-Dpc21FcZ.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-FpxD5uWF.js";
import { S as Skeleton } from "./skeleton-Dqb-pj86.js";
import { S as StatusBadge } from "./StatusBadge-SH1v-jzM.js";
import { m as motion } from "./proxy-wc-Epku5.js";
import { T as TrendingUp } from "./trending-up-BCFsR7bp.js";
import { G as GraduationCap } from "./graduation-cap-CBMRxSxJ.js";
function StatCard({
  icon: Icon,
  label,
  value,
  color,
  loading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated hover:shadow-md transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-12" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: label })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `h-11 w-11 rounded-xl flex items-center justify-center ${color}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" })
      }
    )
  ] }) }) });
}
function StudentDashboard() {
  var _a;
  const { profile } = useAuth();
  const { data: applications = [], isLoading: appsLoading } = useListMyApplications();
  const { data: eligible = [], isLoading: intLoading } = useListEligibleInternships(profile == null ? void 0 : profile.cgpa);
  const { data: results = [] } = useListMyExamResults();
  const pendingApps = applications.filter(
    (a) => a.status === ApplicationStatus.Pending
  ).length;
  const selectedApps = applications.filter(
    (a) => a.status === ApplicationStatus.Selected
  ).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-7xl mx-auto space-y-8",
      "data-ocid": "student-dashboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: -16 },
            animate: { opacity: 1, y: 0 },
            className: "bg-gradient-to-br from-primary via-primary/90 to-primary/70 rounded-xl p-6 text-primary-foreground shadow-md",
            "data-ocid": "student-dashboard.welcome.card",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/70 text-xs font-semibold uppercase tracking-widest mb-1", children: "Student Portal" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl font-bold", children: [
                  "Welcome back, ",
                  ((_a = profile == null ? void 0 : profile.name) == null ? void 0 : _a.split(" ")[0]) ?? "Student",
                  "!"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary-foreground/80 text-sm mt-1", children: [
                  profile == null ? void 0 : profile.email,
                  (profile == null ? void 0 : profile.cgpa) !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    " ",
                    " ·  CGPA: ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: profile.cgpa.toFixed(2) })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary-foreground/15 text-primary-foreground border-primary-foreground/25 text-xs", children: [
                  eligible.length,
                  " eligible internship",
                  eligible.length !== 1 ? "s" : ""
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    asChild: true,
                    size: "sm",
                    variant: "secondary",
                    "data-ocid": "student-dashboard.explore_link",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/student/internships", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-3.5 w-3.5 mr-1.5" }),
                      " Explore Now"
                    ] })
                  }
                )
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
            "data-ocid": "student-dashboard.stats.section",
            children: [
              {
                icon: Briefcase,
                label: "Eligible Internships",
                value: eligible.length,
                color: "bg-primary/10 text-primary",
                loading: intLoading
              },
              {
                icon: FileText,
                label: "My Applications",
                value: applications.length,
                color: "bg-secondary text-secondary-foreground",
                loading: appsLoading
              },
              {
                icon: GraduationCap,
                label: "Pending Reviews",
                value: pendingApps,
                color: "bg-warning/15 text-warning",
                loading: appsLoading
              },
              {
                icon: Award,
                label: "Offers Received",
                value: selectedApps,
                color: "bg-success/15 text-success",
                loading: appsLoading
              }
            ].map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: i * 0.08 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { ...stat })
              },
              stat.label
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.3 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated h-full", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "border-b border-border pb-3 flex flex-row items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-display font-semibold flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "h-4 w-4 text-primary" }),
                    "Recent Applications"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: "/student/applications",
                      className: "text-xs text-primary hover:underline font-medium",
                      "data-ocid": "student-dashboard.all_apps_link",
                      children: "View all →"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: appsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLoader, {}) : applications.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-col items-center justify-center py-10 text-center",
                    "data-ocid": "student-dashboard.applications.empty_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-8 w-8 text-muted-foreground/40 mb-2" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No applications yet" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Link,
                        {
                          to: "/student/internships",
                          className: "text-sm text-primary hover:underline mt-1",
                          children: "Browse internships →"
                        }
                      )
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y divide-border", children: applications.slice(0, 5).map((app, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "px-5 py-3.5 flex items-center justify-between hover:bg-muted/20 transition-colors",
                    "data-ocid": `student-dashboard.application.item.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground font-medium truncate", children: [
                        "Application #",
                        app.internshipId.toString()
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: app.status })
                    ]
                  },
                  app.id.toString()
                )) }) })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.4 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated h-full", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "border-b border-border pb-3 flex flex-row items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-display font-semibold flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary" }),
                    "Exam Results"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: "/student/results",
                      className: "text-xs text-primary hover:underline font-medium",
                      "data-ocid": "student-dashboard.all_results_link",
                      children: "View all →"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: results.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-col items-center justify-center py-10 text-center",
                    "data-ocid": "student-dashboard.results.empty_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-8 w-8 text-muted-foreground/40 mb-2" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No exams taken yet" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Link,
                        {
                          to: "/student/exams",
                          className: "text-sm text-primary hover:underline mt-1",
                          children: "Take an exam →"
                        }
                      )
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y divide-border", children: results.slice(0, 5).map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "px-5 py-3.5 flex items-center justify-between hover:bg-muted/20 transition-colors",
                    "data-ocid": `student-dashboard.result.item.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground font-medium", children: [
                          "Exam #",
                          r.examId.toString()
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                          r.score.toString(),
                          "/",
                          r.totalQuestions.toString(),
                          " ",
                          "correct"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          className: `status-badge ${r.passed ? "status-success" : "status-destructive"}`,
                          children: [
                            r.passed ? "Passed" : "Failed",
                            " —",
                            " ",
                            r.percentage.toFixed(0),
                            "%"
                          ]
                        }
                      )
                    ]
                  },
                  `${r.examId}-${i}`
                )) }) })
              ] })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.5 },
            className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
            "data-ocid": "student-dashboard.quick_actions.section",
            children: [
              {
                label: "Update Profile",
                path: "/student/profile",
                icon: GraduationCap,
                desc: "Edit your name, email & CGPA"
              },
              {
                label: "Browse Internships",
                path: "/student/internships",
                icon: Briefcase,
                desc: `${eligible.length} positions available`
              },
              {
                label: "Take Exam",
                path: "/student/exams",
                icon: BookOpen,
                desc: "Active exams ready for you"
              }
            ].map((action, i) => {
              const Icon = action.icon;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: action.path,
                  "data-ocid": `student-dashboard.quick_action.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated cursor-pointer hover:shadow-md hover:border-primary/40 transition-smooth group", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5 text-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: action.label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: action.desc })
                    ] })
                  ] }) })
                },
                action.label
              );
            })
          }
        )
      ]
    }
  );
}
export {
  StudentDashboard as default
};
