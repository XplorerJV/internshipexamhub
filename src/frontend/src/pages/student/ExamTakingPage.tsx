import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertCircle,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Send,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { LoadingSpinner } from "../../components/LoadingSpinner";
import {
  useGetExam,
  useListExamQuestions,
  useSubmitExam,
} from "../../hooks/useBackend";
import type { Answer } from "../../types";

// ─── Timer ───────────────────────────────────────────────────────────────────────
function ExamTimer({
  totalSeconds,
  onExpire,
}: {
  totalSeconds: number;
  onExpire: () => void;
}) {
  const [remaining, setRemaining] = useState(totalSeconds);
  const expired = useRef(false);

  useEffect(() => {
    if (remaining <= 0) {
      if (!expired.current) {
        expired.current = true;
        onExpire();
      }
      return;
    }
    const id = setInterval(() => setRemaining((r) => r - 1), 1000);
    return () => clearInterval(id);
  }, [remaining, onExpire]);

  const mins = Math.floor(remaining / 60)
    .toString()
    .padStart(2, "0");
  const secs = (remaining % 60).toString().padStart(2, "0");
  const isWarning = remaining < 300; // < 5 min
  const isUrgent = remaining < 60;

  return (
    <div
      className={`flex items-center gap-2 font-mono text-lg font-bold px-4 py-2 rounded-lg border transition-colors ${
        isUrgent
          ? "bg-destructive/10 border-destructive text-destructive animate-pulse"
          : isWarning
            ? "bg-warning/10 border-warning/50 text-warning"
            : "bg-muted border-border text-foreground"
      }`}
      data-ocid="exam-taking.timer"
    >
      <Clock className="h-4 w-4" />
      {mins}:{secs}
    </div>
  );
}

// ─── Auto-submit Modal ────────────────────────────────────────────────────────────
function AutoSubmitModal({ onSubmit }: { onSubmit: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onSubmit, 3000);
    return () => clearTimeout(timer);
  }, [onSubmit]);

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-card rounded-xl border border-border shadow-2xl max-w-sm w-full p-6 text-center"
        data-ocid="exam-taking.auto_submit.dialog"
      >
        <div className="h-14 w-14 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="h-7 w-7 text-destructive" />
        </div>
        <h3 className="font-display font-bold text-xl text-foreground">
          Time's Up!
        </h3>
        <p className="text-sm text-muted-foreground mt-2 mb-4">
          Your exam time has expired. Submitting automatically in 3 seconds…
        </p>
        <Button
          onClick={onSubmit}
          className="w-full"
          data-ocid="exam-taking.auto_submit.confirm_button"
        >
          Submit Now
        </Button>
      </motion.div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────────
export default function ExamTakingPage() {
  const { examId } = useParams({ strict: false }) as { examId: string };
  const navigate = useNavigate();
  const examIdBig = examId ? BigInt(examId) : undefined;

  const { data: exam, isLoading: examLoading } = useGetExam(examIdBig);
  const { data: questions = [], isLoading: qLoading } =
    useListExamQuestions(examIdBig);
  const submit = useSubmitExam();

  const [answers, setAnswers] = useState<Map<string, bigint>>(new Map());
  const [current, setCurrent] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const autoSaveRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Auto-save every 10 seconds (local state — already tracked in answers map)
  useEffect(() => {
    autoSaveRef.current = setInterval(() => {
      // answers are stored in state — no-op side-effect for visual feedback if desired
    }, 10_000);
    return () => {
      if (autoSaveRef.current) clearInterval(autoSaveRef.current);
    };
  }, []);

  const handleSubmit = useCallback(async () => {
    if (submitted) return;
    setSubmitted(true);
    const payload: Answer[] = Array.from(answers.entries()).map(
      ([qId, opt]) => ({
        questionId: BigInt(qId),
        selectedOption: opt,
      }),
    );
    try {
      await submit.mutateAsync({ examId: examIdBig!, answers: payload });
      navigate({ to: `/student/exams/${examId}/result` as "/" });
    } catch {
      setSubmitted(false);
    }
  }, [submitted, answers, submit, examIdBig, examId, navigate]);

  const handleTimerExpire = useCallback(() => {
    setTimedOut(true);
  }, []);

  if (examLoading || qLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size="lg" label="Loading exam…" />
      </div>
    );
  }

  if (!exam) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center">
        <AlertCircle className="h-12 w-12 text-muted-foreground/50" />
        <p className="font-display font-semibold text-foreground">
          Exam not found
        </p>
        <Button
          variant="outline"
          onClick={() => navigate({ to: "/student/exams" })}
        >
          Back to Exams
        </Button>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center">
        <AlertCircle className="h-12 w-12 text-muted-foreground/50" />
        <p className="font-display font-semibold text-foreground">
          No questions available for this exam.
        </p>
        <Button
          variant="outline"
          onClick={() => navigate({ to: "/student/exams" })}
        >
          Back to Exams
        </Button>
      </div>
    );
  }

  const q = questions[current];
  const options = [
    { key: 0n, label: "A", text: q.optionA },
    { key: 1n, label: "B", text: q.optionB },
    { key: 2n, label: "C", text: q.optionC },
    { key: 3n, label: "D", text: q.optionD },
  ];
  const selected = answers.get(q.id.toString());
  const isLastQuestion = current === questions.length - 1;

  function selectAnswer(optionKey: bigint) {
    if (submitted) return;
    setAnswers((prev) => new Map(prev).set(q.id.toString(), optionKey));
  }

  return (
    <div className="min-h-screen bg-background" data-ocid="exam-taking.page">
      {timedOut && !submitted && <AutoSubmitModal onSubmit={handleSubmit} />}

      {/* Top bar */}
      <div className="sticky top-0 z-10 bg-card border-b border-border shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="font-display font-bold text-foreground truncate">
              {exam.title}
            </h2>
            <p className="text-xs text-muted-foreground">
              Question{" "}
              <strong className="text-foreground">{current + 1}</strong> of{" "}
              <strong className="text-foreground">{questions.length}</strong>
              {" · "}
              <span className="text-muted-foreground">
                {answers.size} answered
              </span>
            </p>
          </div>
          <ExamTimer
            totalSeconds={Number(exam.durationMinutes) * 60}
            onExpire={handleTimerExpire}
          />
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Progress bar */}
        <div className="w-full bg-muted rounded-full h-1.5">
          <motion.div
            className="bg-primary h-1.5 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((current + 1) / questions.length) * 100}%` }}
            transition={{ duration: 0.3 }}
            aria-hidden="true"
          />
        </div>

        {/* Question navigator pills */}
        <div
          className="flex flex-wrap gap-1.5"
          data-ocid="exam-taking.question_nav"
        >
          {questions.map((question, idx) => {
            const isAnswered = answers.has(question.id.toString());
            const isCurrent = idx === current;
            return (
              <button
                key={question.id.toString()}
                type="button"
                onClick={() => setCurrent(idx)}
                className={`h-7 w-7 rounded text-xs font-medium transition-colors ${
                  isCurrent
                    ? "bg-primary text-primary-foreground"
                    : isAnswered
                      ? "bg-success/20 text-success border border-success/40"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
                data-ocid={`exam-taking.question_pill.${idx + 1}`}
                aria-label={`Question ${idx + 1}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Question card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="card-elevated p-6 space-y-5"
            data-ocid="exam-taking.question.card"
          >
            <div className="flex items-start gap-3">
              <Badge variant="secondary" className="shrink-0 mt-0.5">
                Q{current + 1}
              </Badge>
              <p className="font-medium text-foreground leading-relaxed text-base">
                {q.text}
              </p>
            </div>

            <div className="grid gap-3" data-ocid="exam-taking.options">
              {options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => selectAnswer(opt.key)}
                  disabled={submitted}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-lg border text-left text-sm transition-smooth w-full disabled:cursor-not-allowed ${
                    selected === opt.key
                      ? "border-primary bg-primary/5 text-foreground shadow-sm"
                      : "border-border hover:border-primary/40 hover:bg-muted/30 text-muted-foreground hover:text-foreground"
                  }`}
                  data-ocid={`exam-taking.option.${opt.label}`}
                >
                  <span
                    className={`h-8 w-8 rounded-full border-2 flex-shrink-0 flex items-center justify-center font-semibold text-sm ${
                      selected === opt.key
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    {opt.label}
                  </span>
                  <span className="flex-1">{opt.text}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setCurrent((c) => c - 1)}
            disabled={current === 0}
            data-ocid="exam-taking.prev_button"
          >
            <ChevronLeft className="h-4 w-4 mr-1" /> Previous
          </Button>

          <span className="text-xs text-muted-foreground hidden sm:block">
            {answers.size} of {questions.length} answered
          </span>

          {!isLastQuestion ? (
            <Button
              type="button"
              onClick={() => setCurrent((c) => c + 1)}
              data-ocid="exam-taking.next_button"
            >
              Next <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          ) : (
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={submitted || submit.isPending}
              className="gap-2 bg-success hover:bg-success/90 text-white"
              data-ocid="exam-taking.submit_button"
            >
              <Send className="h-4 w-4" />
              {submit.isPending ? (
                <span data-ocid="exam-taking.submit.loading_state">
                  Submitting…
                </span>
              ) : (
                "Submit Exam"
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
