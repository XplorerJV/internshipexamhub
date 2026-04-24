import { w as useNavigate, c as useListMyExamResults, t as useListExams, j as jsxRuntimeExports, f as Award, S as SectionLoader, d as Button } from "./index-Dpc21FcZ.js";
import { m as motion } from "./proxy-wc-Epku5.js";
import { C as CircleCheckBig } from "./circle-check-big-o_E_Hqc6.js";
import { C as Clock } from "./clock-C8VjsoOT.js";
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
function StudentResultsPage() {
  const navigate = useNavigate();
  const { data: results = [], isLoading } = useListMyExamResults();
  const { data: exams = [] } = useListExams();
  const examMap = new Map(exams.map((e) => [e.id.toString(), e]));
  const passed = results.filter((r) => r.passed).length;
  const avgPct = results.length > 0 ? (results.reduce((s, r) => s + r.percentage, 0) / results.length).toFixed(1) : "—";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-5xl mx-auto space-y-6",
      "data-ocid": "student-results.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -12 },
            animate: { opacity: 1, y: 0 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "My Exam Results" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Review your performance across all examinations." })
            ]
          }
        ),
        results.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.1 },
            className: "grid grid-cols-3 gap-4",
            "data-ocid": "student-results.summary.section",
            children: [
              {
                label: "Total Taken",
                value: results.length,
                icon: Award,
                color: "bg-primary/10 text-primary"
              },
              {
                label: "Passed",
                value: passed,
                icon: CircleCheckBig,
                color: "bg-emerald-100 text-emerald-700"
              },
              {
                label: "Avg Score",
                value: `${avgPct}%`,
                icon: Clock,
                color: "bg-amber-100 text-amber-700"
              }
            ].map(({ label, value, icon: Icon, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "card-elevated p-4 flex items-center gap-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${color}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold font-display text-xl text-foreground", children: value }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label })
                  ] })
                ]
              },
              label
            ))
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLoader, {}) : results.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-20 gap-3",
            "data-ocid": "student-results.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-12 w-12 text-muted-foreground/40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "No results yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Complete an exam to see your results here." })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "student-results.list", children: results.map((result, i) => {
          const exam = examMap.get(result.examId.toString());
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: i * 0.06 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "card-elevated p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-md transition-smooth",
                  "data-ocid": `student-results.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0 ${result.passed ? "bg-emerald-100" : "bg-red-100"}`,
                        children: result.passed ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-6 w-6 text-emerald-600" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-6 w-6 text-destructive" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: (exam == null ? void 0 : exam.title) ?? `Exam #${result.examId}` }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                        "Submitted: ",
                        formatDate(result.submittedAt)
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-6 items-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold font-display text-lg text-foreground", children: [
                          result.score.toString(),
                          "/",
                          result.totalQuestions.toString()
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Correct" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "p",
                          {
                            className: `font-bold font-display text-lg ${result.passed ? "text-emerald-600" : "text-destructive"}`,
                            children: [
                              result.percentage.toFixed(1),
                              "%"
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Score" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `status-badge text-sm ${result.passed ? "status-success" : "status-destructive"}`,
                          children: result.passed ? "Passed" : "Failed"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          variant: "outline",
                          size: "sm",
                          onClick: () => navigate({
                            to: `/student/exams/${result.examId.toString()}/result`
                          }),
                          "data-ocid": `student-results.view_detail.${i + 1}`,
                          children: "Details"
                        }
                      )
                    ] })
                  ]
                }
              )
            },
            `${result.examId}-${i}`
          );
        }) })
      ]
    }
  );
}
export {
  StudentResultsPage as default
};
