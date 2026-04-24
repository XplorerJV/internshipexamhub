import { h as createLucideIcon, t as useListExams, j as jsxRuntimeExports, S as SectionLoader, g as BookOpen, w as useNavigate, x as useGetMyExamResult, B as Badge, d as Button } from "./index-Dpc21FcZ.js";
import { m as motion } from "./proxy-wc-Epku5.js";
import { C as Clock } from "./clock-C8VjsoOT.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5", key: "1uzm8b" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const SquareCheckBig = createLucideIcon("square-check-big", __iconNode);
function ExamCard({ exam, index }) {
  const navigate = useNavigate();
  const { data: result } = useGetMyExamResult(exam.id);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.07 },
      "data-ocid": `student-exams.item.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated p-5 flex flex-col gap-4 hover:shadow-md transition-smooth h-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: exam.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5 line-clamp-2", children: exam.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: exam.isActive ? "default" : "secondary",
              className: "shrink-0 ml-2",
              children: exam.isActive ? "Active" : "Inactive"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5 text-primary" }),
            exam.durationMinutes.toString(),
            " min"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { className: "h-3.5 w-3.5 text-primary" }),
            exam.totalQuestions.toString(),
            " questions"
          ] })
        ] }),
        result ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `text-sm px-3 py-2.5 rounded-lg border ${result.passed ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-200 text-destructive"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: result.passed ? "✓ Passed" : "✗ Failed" }),
              " — ",
              "Score: ",
              result.score.toString(),
              "/",
              result.totalQuestions.toString(),
              " ",
              "(",
              result.percentage.toFixed(1),
              "%)",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  className: "ml-2 h-auto py-0 px-1 text-xs",
                  onClick: () => navigate({
                    to: `/student/exams/${exam.id.toString()}/result`
                  }),
                  "data-ocid": `student-exams.view_result.${index + 1}`,
                  children: "View details →"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            onClick: () => navigate({ to: `/student/exams/${exam.id.toString()}` }),
            disabled: !exam.isActive,
            className: "w-full",
            "data-ocid": `student-exams.start_button.${index + 1}`,
            children: exam.isActive ? "Start Exam" : "Not Available"
          }
        )
      ] })
    }
  );
}
function StudentExamsPage() {
  const { data: exams = [], isLoading } = useListExams();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-7xl mx-auto space-y-6",
      "data-ocid": "student-exams.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -12 },
            animate: { opacity: 1, y: 0 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Online Exams" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Take scheduled exams. Each exam is timed and auto-submitted when the timer ends." })
            ]
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLoader, {}) : exams.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-20 gap-3",
            "data-ocid": "student-exams.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-12 w-12 text-muted-foreground/40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "No exams available" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Check back later for new exams." })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-5",
            "data-ocid": "student-exams.list",
            children: exams.map((exam, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ExamCard, { exam, index: i }, exam.id.toString()))
          }
        )
      ]
    }
  );
}
export {
  StudentExamsPage as default
};
