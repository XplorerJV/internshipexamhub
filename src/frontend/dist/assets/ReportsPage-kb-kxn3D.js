import { J as useListAllResults, H as useListStudents, t as useListExams, r as reactExports, j as jsxRuntimeExports, a2 as ChartColumn, I as Input, S as SectionLoader, B as Badge } from "./index-Dpc21FcZ.js";
import { S as Search } from "./search-bYw2c96i.js";
import { C as CircleCheck } from "./circle-check-CrF5D0jx.js";
import { C as CircleX } from "./circle-x-CIsAZjrT.js";
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function AdminReportsPage() {
  const { data: results = [], isLoading } = useListAllResults();
  const { data: students = [] } = useListStudents();
  const { data: exams = [] } = useListExams();
  const [search, setSearch] = reactExports.useState("");
  const [filter, setFilter] = reactExports.useState("all");
  const studentMap = reactExports.useMemo(
    () => new Map(students.map((s) => [s.userId.toString(), s])),
    [students]
  );
  const examMap = reactExports.useMemo(
    () => new Map(exams.map((e) => [e.id.toString(), e])),
    [exams]
  );
  const filtered = reactExports.useMemo(() => {
    return results.filter((r) => {
      const student = studentMap.get(r.studentId.toString());
      const exam = examMap.get(r.examId.toString());
      const matchesSearch = !search || (student == null ? void 0 : student.name.toLowerCase().includes(search.toLowerCase())) || (student == null ? void 0 : student.email.toLowerCase().includes(search.toLowerCase())) || (exam == null ? void 0 : exam.title.toLowerCase().includes(search.toLowerCase()));
      const matchesFilter = filter === "all" || (filter === "pass" ? r.passed : !r.passed);
      return matchesSearch && matchesFilter;
    });
  }, [results, search, filter, studentMap, examMap]);
  const passCount = results.filter((r) => r.passed).length;
  const failCount = results.length - passCount;
  const avgPct = results.length > 0 ? (results.reduce((sum, r) => sum + r.percentage, 0) / results.length).toFixed(1) : "—";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-6xl mx-auto space-y-6",
      "data-ocid": "admin-reports.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Exam Reports" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "All student exam results and performance analytics." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [
          {
            label: "Total Attempts",
            value: results.length,
            color: "bg-primary/10 text-primary",
            ocid: "admin-reports.stat.total"
          },
          {
            label: "Passed",
            value: passCount,
            color: "bg-[oklch(0.62_0.17_142)]/15 text-[oklch(0.38_0.17_142)]",
            ocid: "admin-reports.stat.passed"
          },
          {
            label: "Failed",
            value: failCount,
            color: "bg-destructive/10 text-destructive",
            ocid: "admin-reports.stat.failed"
          },
          {
            label: "Avg. Score",
            value: `${avgPct}%`,
            color: "bg-[oklch(0.65_0.18_56)]/15 text-[oklch(0.45_0.18_56)]",
            ocid: "admin-reports.stat.avg"
          }
        ].map(({ label, value, color, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "card-elevated p-4 flex items-center gap-3",
            "data-ocid": ocid,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-5 w-5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-foreground", children: value }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label })
              ] })
            ]
          },
          label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 max-w-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Search by student or exam...",
                value: search,
                onChange: (e) => setSearch(e.target.value),
                className: "pl-9",
                "data-ocid": "admin-reports.search_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: ["all", "pass", "fail"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setFilter(f),
              className: `px-4 py-2 rounded-lg text-sm font-medium border transition-smooth ${filter === f ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border hover:bg-muted/40"}`,
              "data-ocid": `admin-reports.filter.${f}`,
              children: f === "all" ? "All" : f === "pass" ? "Passed" : "Failed"
            },
            f
          )) })
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLoader, {}) : results.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-20 gap-3",
            "data-ocid": "admin-reports.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-12 w-12 text-muted-foreground/50" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "No results yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Exam results will appear here after students complete exams." })
            ]
          }
        ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-16 gap-3",
            "data-ocid": "admin-reports.no_match_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-10 w-10 text-muted-foreground/40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No results match your search." })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-elevated overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", "data-ocid": "admin-reports.table", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 font-semibold text-muted-foreground", children: "Student" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 font-semibold text-muted-foreground hidden md:table-cell", children: "Exam" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-5 py-3 font-semibold text-muted-foreground", children: "Score" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-5 py-3 font-semibold text-muted-foreground hidden sm:table-cell", children: "Percentage" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-5 py-3 font-semibold text-muted-foreground", children: "Result" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 font-semibold text-muted-foreground hidden lg:table-cell", children: "Submitted" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((result, i) => {
            var _a;
            const student = studentMap.get(result.studentId.toString());
            const exam = examMap.get(result.examId.toString());
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-b border-border last:border-0 hover:bg-muted/20 transition-colors",
                "data-ocid": `admin-reports.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-primary", children: ((_a = student == null ? void 0 : student.name) == null ? void 0 : _a.charAt(0).toUpperCase()) ?? "?" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate", children: (student == null ? void 0 : student.name) ?? "Unknown" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate hidden sm:block", children: (student == null ? void 0 : student.email) ?? "" })
                    ] })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-muted-foreground hidden md:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate max-w-[180px] block", children: (exam == null ? void 0 : exam.title) ?? "Unknown Exam" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-5 py-3.5 text-right font-semibold text-foreground", children: [
                    result.score.toString(),
                    "/",
                    result.totalQuestions.toString()
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-right hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: `font-semibold ${result.passed ? "text-[oklch(0.38_0.17_142)]" : "text-destructive"}`,
                      children: [
                        result.percentage.toFixed(1),
                        "%"
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-center", children: result.passed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      className: "bg-[oklch(0.62_0.17_142)]/15 text-[oklch(0.38_0.17_142)] border-[oklch(0.62_0.17_142)]/30 gap-1",
                      variant: "outline",
                      "data-ocid": `admin-reports.pass_badge.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }),
                        "Pass"
                      ]
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      className: "bg-destructive/10 text-destructive border-destructive/30 gap-1",
                      variant: "outline",
                      "data-ocid": `admin-reports.fail_badge.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3 w-3" }),
                        "Fail"
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-muted-foreground hidden lg:table-cell text-xs", children: formatDate(result.submittedAt) })
                ]
              },
              `${result.studentId.toString()}-${result.examId.toString()}`
            );
          }) })
        ] }) })
      ]
    }
  );
}
export {
  AdminReportsPage as default
};
