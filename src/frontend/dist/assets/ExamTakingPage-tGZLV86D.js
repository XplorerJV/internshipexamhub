import { h as createLucideIcon, r as reactExports, j as jsxRuntimeExports, y as useParams, w as useNavigate, z as useGetExam, C as useListExamQuestions, D as useSubmitExam, E as LoadingSpinner, d as Button, B as Badge } from "./index-Dpc21FcZ.js";
import { C as CircleAlert } from "./circle-alert-DrBDwDy8.js";
import { M as MotionConfigContext, i as isHTMLElement, u as useConstant, P as PresenceContext, a as usePresence, b as useIsomorphicLayoutEffect, L as LayoutGroupContext, m as motion } from "./proxy-wc-Epku5.js";
import { C as ChevronLeft } from "./chevron-left-DeEuaHyI.js";
import { C as ChevronRight } from "./chevron-right-DfEx_Zo-.js";
import { T as TriangleAlert } from "./triangle-alert-Bktyk-QD.js";
import { C as Clock } from "./clock-C8VjsoOT.js";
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
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup === "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup === "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
class PopChildMeasure extends reactExports.Component {
  getSnapshotBeforeUpdate(prevProps) {
    const element = this.props.childRef.current;
    if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
      const parent = element.offsetParent;
      const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
      const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
      const computedStyle = getComputedStyle(element);
      const size = this.props.sizeRef.current;
      size.height = parseFloat(computedStyle.height);
      size.width = parseFloat(computedStyle.width);
      size.top = element.offsetTop;
      size.left = element.offsetLeft;
      size.right = parentWidth - size.width - size.left;
      size.bottom = parentHeight - size.height - size.top;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function PopChild({ children, isPresent, anchorX, anchorY, root, pop }) {
  var _a;
  const id = reactExports.useId();
  const ref = reactExports.useRef(null);
  const size = reactExports.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  });
  const { nonce } = reactExports.useContext(MotionConfigContext);
  const childRef = ((_a = children.props) == null ? void 0 : _a.ref) ?? (children == null ? void 0 : children.ref);
  const composedRef = useComposedRefs(ref, childRef);
  reactExports.useInsertionEffect(() => {
    const { width, height, top, left, right, bottom } = size.current;
    if (isPresent || pop === false || !ref.current || !width || !height)
      return;
    const x = anchorX === "left" ? `left: ${left}` : `right: ${right}`;
    const y = anchorY === "bottom" ? `bottom: ${bottom}` : `top: ${top}`;
    ref.current.dataset.motionPopId = id;
    const style = document.createElement("style");
    if (nonce)
      style.nonce = nonce;
    const parent = root ?? document.head;
    parent.appendChild(style);
    if (style.sheet) {
      style.sheet.insertRule(`
          [data-motion-pop-id="${id}"] {
            position: absolute !important;
            width: ${width}px !important;
            height: ${height}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `);
    }
    return () => {
      var _a2;
      (_a2 = ref.current) == null ? void 0 : _a2.removeAttribute("data-motion-pop-id");
      if (parent.contains(style)) {
        parent.removeChild(style);
      }
    };
  }, [isPresent]);
  return jsxRuntimeExports.jsx(PopChildMeasure, { isPresent, childRef: ref, sizeRef: size, pop, children: pop === false ? children : reactExports.cloneElement(children, { ref: composedRef }) });
}
const PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
  const presenceChildren = useConstant(newChildrenMap);
  const id = reactExports.useId();
  let isReusedContext = true;
  let context = reactExports.useMemo(() => {
    isReusedContext = false;
    return {
      id,
      initial,
      isPresent,
      custom,
      onExitComplete: (childId) => {
        presenceChildren.set(childId, true);
        for (const isComplete of presenceChildren.values()) {
          if (!isComplete)
            return;
        }
        onExitComplete && onExitComplete();
      },
      register: (childId) => {
        presenceChildren.set(childId, false);
        return () => presenceChildren.delete(childId);
      }
    };
  }, [isPresent, presenceChildren, onExitComplete]);
  if (presenceAffectsLayout && isReusedContext) {
    context = { ...context };
  }
  reactExports.useMemo(() => {
    presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
  }, [isPresent]);
  reactExports.useEffect(() => {
    !isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
  }, [isPresent]);
  children = jsxRuntimeExports.jsx(PopChild, { pop: mode === "popLayout", isPresent, anchorX, anchorY, root, children });
  return jsxRuntimeExports.jsx(PresenceContext.Provider, { value: context, children });
};
function newChildrenMap() {
  return /* @__PURE__ */ new Map();
}
const getChildKey = (child) => child.key || "";
function onlyElements(children) {
  const filtered = [];
  reactExports.Children.forEach(children, (child) => {
    if (reactExports.isValidElement(child))
      filtered.push(child);
  });
  return filtered;
}
const AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
  const [isParentPresent, safeToRemove] = usePresence(propagate);
  const presentChildren = reactExports.useMemo(() => onlyElements(children), [children]);
  const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
  const isInitialRender = reactExports.useRef(true);
  const pendingPresentChildren = reactExports.useRef(presentChildren);
  const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
  const exitingComponents = reactExports.useRef(/* @__PURE__ */ new Set());
  const [diffedChildren, setDiffedChildren] = reactExports.useState(presentChildren);
  const [renderedChildren, setRenderedChildren] = reactExports.useState(presentChildren);
  useIsomorphicLayoutEffect(() => {
    isInitialRender.current = false;
    pendingPresentChildren.current = presentChildren;
    for (let i = 0; i < renderedChildren.length; i++) {
      const key = getChildKey(renderedChildren[i]);
      if (!presentKeys.includes(key)) {
        if (exitComplete.get(key) !== true) {
          exitComplete.set(key, false);
        }
      } else {
        exitComplete.delete(key);
        exitingComponents.current.delete(key);
      }
    }
  }, [renderedChildren, presentKeys.length, presentKeys.join("-")]);
  const exitingChildren = [];
  if (presentChildren !== diffedChildren) {
    let nextChildren = [...presentChildren];
    for (let i = 0; i < renderedChildren.length; i++) {
      const child = renderedChildren[i];
      const key = getChildKey(child);
      if (!presentKeys.includes(key)) {
        nextChildren.splice(i, 0, child);
        exitingChildren.push(child);
      }
    }
    if (mode === "wait" && exitingChildren.length) {
      nextChildren = exitingChildren;
    }
    setRenderedChildren(onlyElements(nextChildren));
    setDiffedChildren(presentChildren);
    return null;
  }
  const { forceRender } = reactExports.useContext(LayoutGroupContext);
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: renderedChildren.map((child) => {
    const key = getChildKey(child);
    const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
    const onExit = () => {
      if (exitingComponents.current.has(key)) {
        return;
      }
      if (exitComplete.has(key)) {
        exitingComponents.current.add(key);
        exitComplete.set(key, true);
      } else {
        return;
      }
      let isEveryExitComplete = true;
      exitComplete.forEach((isExitComplete) => {
        if (!isExitComplete)
          isEveryExitComplete = false;
      });
      if (isEveryExitComplete) {
        forceRender == null ? void 0 : forceRender();
        setRenderedChildren(pendingPresentChildren.current);
        propagate && (safeToRemove == null ? void 0 : safeToRemove());
        onExitComplete && onExitComplete();
      }
    };
    return jsxRuntimeExports.jsx(PresenceChild, { isPresent, initial: !isInitialRender.current || initial ? void 0 : false, custom, presenceAffectsLayout, mode, root, onExitComplete: isPresent ? void 0 : onExit, anchorX, anchorY, children: child }, key);
  }) });
};
function ExamTimer({
  totalSeconds,
  onExpire
}) {
  const [remaining, setRemaining] = reactExports.useState(totalSeconds);
  const expired = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (remaining <= 0) {
      if (!expired.current) {
        expired.current = true;
        onExpire();
      }
      return;
    }
    const id = setInterval(() => setRemaining((r) => r - 1), 1e3);
    return () => clearInterval(id);
  }, [remaining, onExpire]);
  const mins = Math.floor(remaining / 60).toString().padStart(2, "0");
  const secs = (remaining % 60).toString().padStart(2, "0");
  const isWarning = remaining < 300;
  const isUrgent = remaining < 60;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex items-center gap-2 font-mono text-lg font-bold px-4 py-2 rounded-lg border transition-colors ${isUrgent ? "bg-destructive/10 border-destructive text-destructive animate-pulse" : isWarning ? "bg-warning/10 border-warning/50 text-warning" : "bg-muted border-border text-foreground"}`,
      "data-ocid": "exam-taking.timer",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4" }),
        mins,
        ":",
        secs
      ]
    }
  );
}
function AutoSubmitModal({ onSubmit }) {
  reactExports.useEffect(() => {
    const timer = setTimeout(onSubmit, 3e3);
    return () => clearTimeout(timer);
  }, [onSubmit]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      className: "bg-card rounded-xl border border-border shadow-2xl max-w-sm w-full p-6 text-center",
      "data-ocid": "exam-taking.auto_submit.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-14 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-7 w-7 text-destructive" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-foreground", children: "Time's Up!" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2 mb-4", children: "Your exam time has expired. Submitting automatically in 3 seconds…" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: onSubmit,
            className: "w-full",
            "data-ocid": "exam-taking.auto_submit.confirm_button",
            children: "Submit Now"
          }
        )
      ]
    }
  ) });
}
function ExamTakingPage() {
  const { examId } = useParams({ strict: false });
  const navigate = useNavigate();
  const examIdBig = examId ? BigInt(examId) : void 0;
  const { data: exam, isLoading: examLoading } = useGetExam(examIdBig);
  const { data: questions = [], isLoading: qLoading } = useListExamQuestions(examIdBig);
  const submit = useSubmitExam();
  const [answers, setAnswers] = reactExports.useState(/* @__PURE__ */ new Map());
  const [current, setCurrent] = reactExports.useState(0);
  const [submitted, setSubmitted] = reactExports.useState(false);
  const [timedOut, setTimedOut] = reactExports.useState(false);
  const autoSaveRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    autoSaveRef.current = setInterval(() => {
    }, 1e4);
    return () => {
      if (autoSaveRef.current) clearInterval(autoSaveRef.current);
    };
  }, []);
  const handleSubmit = reactExports.useCallback(async () => {
    if (submitted) return;
    setSubmitted(true);
    const payload = Array.from(answers.entries()).map(
      ([qId, opt]) => ({
        questionId: BigInt(qId),
        selectedOption: opt
      })
    );
    try {
      await submit.mutateAsync({ examId: examIdBig, answers: payload });
      navigate({ to: `/student/exams/${examId}/result` });
    } catch {
      setSubmitted(false);
    }
  }, [submitted, answers, submit, examIdBig, examId, navigate]);
  const handleTimerExpire = reactExports.useCallback(() => {
    setTimedOut(true);
  }, []);
  if (examLoading || qLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center min-h-[60vh]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg", label: "Loading exam…" }) });
  }
  if (!exam) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-12 w-12 text-muted-foreground/50" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "Exam not found" }),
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
  if (questions.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-12 w-12 text-muted-foreground/50" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No questions available for this exam." }),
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
  const q = questions[current];
  const options = [
    { key: 0n, label: "A", text: q.optionA },
    { key: 1n, label: "B", text: q.optionB },
    { key: 2n, label: "C", text: q.optionC },
    { key: 3n, label: "D", text: q.optionD }
  ];
  const selected = answers.get(q.id.toString());
  const isLastQuestion = current === questions.length - 1;
  function selectAnswer(optionKey) {
    if (submitted) return;
    setAnswers((prev) => new Map(prev).set(q.id.toString(), optionKey));
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "exam-taking.page", children: [
    timedOut && !submitted && /* @__PURE__ */ jsxRuntimeExports.jsx(AutoSubmitModal, { onSubmit: handleSubmit }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 z-10 bg-card border-b border-border shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground truncate", children: exam.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          "Question",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: current + 1 }),
          " of",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: questions.length }),
          " · ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            answers.size,
            " answered"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ExamTimer,
        {
          totalSeconds: Number(exam.durationMinutes) * 60,
          onExpire: handleTimerExpire
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto p-4 sm:p-6 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full bg-muted rounded-full h-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "bg-primary h-1.5 rounded-full",
          initial: { width: 0 },
          animate: { width: `${(current + 1) / questions.length * 100}%` },
          transition: { duration: 0.3 },
          "aria-hidden": "true"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex flex-wrap gap-1.5",
          "data-ocid": "exam-taking.question_nav",
          children: questions.map((question, idx) => {
            const isAnswered = answers.has(question.id.toString());
            const isCurrent = idx === current;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setCurrent(idx),
                className: `h-7 w-7 rounded text-xs font-medium transition-colors ${isCurrent ? "bg-primary text-primary-foreground" : isAnswered ? "bg-success/20 text-success border border-success/40" : "bg-muted text-muted-foreground hover:bg-muted/80"}`,
                "data-ocid": `exam-taking.question_pill.${idx + 1}`,
                "aria-label": `Question ${idx + 1}`,
                children: idx + 1
              },
              question.id.toString()
            );
          })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 20 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -20 },
          transition: { duration: 0.2 },
          className: "card-elevated p-6 space-y-5",
          "data-ocid": "exam-taking.question.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "shrink-0 mt-0.5", children: [
                "Q",
                current + 1
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground leading-relaxed text-base", children: q.text })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3", "data-ocid": "exam-taking.options", children: options.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => selectAnswer(opt.key),
                disabled: submitted,
                className: `flex items-center gap-3 px-4 py-3.5 rounded-lg border text-left text-sm transition-smooth w-full disabled:cursor-not-allowed ${selected === opt.key ? "border-primary bg-primary/5 text-foreground shadow-sm" : "border-border hover:border-primary/40 hover:bg-muted/30 text-muted-foreground hover:text-foreground"}`,
                "data-ocid": `exam-taking.option.${opt.label}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `h-8 w-8 rounded-full border-2 flex-shrink-0 flex items-center justify-center font-semibold text-sm ${selected === opt.key ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`,
                      children: opt.label
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1", children: opt.text })
                ]
              },
              opt.label
            )) })
          ]
        },
        current
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: () => setCurrent((c) => c - 1),
            disabled: current === 0,
            "data-ocid": "exam-taking.prev_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4 mr-1" }),
              " Previous"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground hidden sm:block", children: [
          answers.size,
          " of ",
          questions.length,
          " answered"
        ] }),
        !isLastQuestion ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            onClick: () => setCurrent((c) => c + 1),
            "data-ocid": "exam-taking.next_button",
            children: [
              "Next ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 ml-1" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            onClick: handleSubmit,
            disabled: submitted || submit.isPending,
            className: "gap-2 bg-success hover:bg-success/90 text-white",
            "data-ocid": "exam-taking.submit_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4" }),
              submit.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-ocid": "exam-taking.submit.loading_state", children: "Submitting…" }) : "Submit Exam"
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  ExamTakingPage as default
};
