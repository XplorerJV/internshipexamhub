import { h as createLucideIcon, y as useParams, w as useNavigate, x as useGetMyExamResult, z as useGetExam, C as useListExamQuestions, j as jsxRuntimeExports, E as LoadingSpinner, d as Button, B as Badge, g as BookOpen } from "./index-Dpc21FcZ.js";
import { C as Card, c as CardContent, a as CardHeader, b as CardTitle } from "./card-FpxD5uWF.js";
import { C as CircleAlert } from "./circle-alert-DrBDwDy8.js";
import { m as motion } from "./proxy-wc-Epku5.js";
import { C as CircleX } from "./circle-x-CIsAZjrT.js";
import { C as CircleCheck } from "./circle-check-CrF5D0jx.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
  ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", key: "1nw9bq" }],
  ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", key: "1np0yb" }],
  ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }]
];
const Trophy = createLucideIcon("trophy", __iconNode);
function ExamResultPage() {
  const { examId } = useParams({ strict: false });
  const navigate = useNavigate();
  const examIdBig = examId ? BigInt(examId) : void 0;
  const { data: result, isLoading: resultLoading } = useGetMyExamResult(examIdBig);
  const { data: exam, isLoading: examLoading } = useGetExam(examIdBig);
  const { data: questions = [], isLoading: qLoading } = useListExamQuestions(examIdBig);
  const isLoading = resultLoading || examLoading || qLoading;
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center min-h-[60vh]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg", label: "Loading result…" }) });
  }
  if (!result) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-12 w-12 text-muted-foreground/50" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "Result not found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "You may not have taken this exam yet." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          onClick: () => navigate({ to: "/student/exams" }),
          children: "Back to Exams"
        }
      )
    ] });
  }
  const scoreLabel = `${result.score}/${result.totalQuestions}`;
  const percentage = result.percentage.toFixed(1);
  const optionLabels = ["A", "B", "C", "D"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 sm:p-6 max-w-3xl mx-auto space-y-6",
      "data-ocid": "exam-result.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: () => navigate({ to: "/student/results" }),
            className: "gap-1 -ml-2",
            "data-ocid": "exam-result.back.button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
              " Back to Results"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: -16 },
            animate: { opacity: 1, y: 0 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Card,
              {
                className: `card-elevated overflow-hidden border-2 ${result.passed ? "border-success/40" : "border-destructive/40"}`,
                "data-ocid": "exam-result.summary.card",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `px-6 py-5 ${result.passed ? "bg-gradient-to-r from-success to-success/80" : "bg-gradient-to-r from-destructive to-destructive/80"} text-white`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 flex-wrap", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                          result.passed ? /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "h-8 w-8 text-yellow-300" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-8 w-8 text-white/80" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-xs font-semibold uppercase tracking-wider", children: "Exam Result" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold", children: (exam == null ? void 0 : exam.title) ?? `Exam #${examId}` })
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            className: `text-base font-bold px-4 py-2 ${result.passed ? "bg-white/20 text-white border-white/30" : "bg-white/20 text-white border-white/30"}`,
                            children: result.passed ? "PASSED" : "FAILED"
                          }
                        )
                      ] })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-6 text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-display font-bold text-foreground", children: scoreLabel }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Correct Answers" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: `text-3xl font-display font-bold ${result.passed ? "text-success" : "text-destructive"}`,
                          children: [
                            percentage,
                            "%"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Percentage" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-display font-bold text-foreground", children: new Date(
                        Number(result.submittedAt / 1000000n)
                      ).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short"
                      }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Submitted" })
                    ] })
                  ] }) })
                ]
              }
            )
          }
        ),
        questions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.2 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "border-b border-border pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-display font-semibold flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary" }),
                "Question Review (",
                questions.length,
                " questions)"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "divide-y divide-border",
                  "data-ocid": "exam-result.questions.list",
                  children: questions.map((q, idx) => {
                    const hasCorrect = q.correctOption != null;
                    const correctIdx = hasCorrect ? Number(q.correctOption) : -1;
                    const allOptions = [
                      q.optionA,
                      q.optionB,
                      q.optionC,
                      q.optionD
                    ];
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "p-4 sm:p-5",
                        "data-ocid": `exam-result.question.item.${idx + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 mb-3", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              Badge,
                              {
                                variant: "secondary",
                                className: "shrink-0 mt-0.5 text-xs",
                                children: [
                                  "Q",
                                  idx + 1
                                ]
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground leading-relaxed", children: q.text })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-2 pl-8", children: allOptions.map((optText, optIdx) => {
                            const isCorrect = hasCorrect && optIdx === correctIdx;
                            const optKey = optionLabels[optIdx];
                            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "div",
                              {
                                className: `flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm border ${isCorrect ? "bg-success/10 border-success/40 text-success-foreground" : "bg-muted/30 border-border text-muted-foreground"}`,
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "span",
                                    {
                                      className: `h-6 w-6 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${isCorrect ? "bg-success text-white" : "bg-muted text-muted-foreground"}`,
                                      children: optionLabels[optIdx]
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1", children: optText }),
                                  isCorrect && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-success shrink-0" })
                                ]
                              },
                              optKey
                            );
                          }) })
                        ]
                      },
                      q.id.toString()
                    );
                  })
                }
              ) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.4 },
            className: "flex items-center gap-3 flex-wrap",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  onClick: () => navigate({ to: "/student/exams" }),
                  "data-ocid": "exam-result.back_to_exams.button",
                  children: "Back to Exams"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  onClick: () => navigate({ to: "/student/results" }),
                  "data-ocid": "exam-result.all_results.button",
                  children: "All Results"
                }
              )
            ]
          }
        )
      ]
    }
  );
}
export {
  ExamResultPage as default
};
