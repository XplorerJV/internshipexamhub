import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { Award, CheckCircle, Clock, XCircle } from "lucide-react";
import { motion } from "motion/react";
import { SectionLoader } from "../../components/LoadingSpinner";
import { useListExams, useListMyExamResults } from "../../hooks/useBackend";

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function StudentResultsPage() {
  const navigate = useNavigate();
  const { data: results = [], isLoading } = useListMyExamResults();
  const { data: exams = [] } = useListExams();
  const examMap = new Map(exams.map((e) => [e.id.toString(), e]));

  const passed = results.filter((r) => r.passed).length;
  const avgPct =
    results.length > 0
      ? (
          results.reduce((s, r) => s + r.percentage, 0) / results.length
        ).toFixed(1)
      : "—";

  return (
    <div
      className="p-6 max-w-5xl mx-auto space-y-6"
      data-ocid="student-results.page"
    >
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-2xl font-bold text-foreground">
          My Exam Results
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Review your performance across all examinations.
        </p>
      </motion.div>

      {/* Summary Row */}
      {results.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4"
          data-ocid="student-results.summary.section"
        >
          {[
            {
              label: "Total Taken",
              value: results.length,
              icon: Award,
              color: "bg-primary/10 text-primary",
            },
            {
              label: "Passed",
              value: passed,
              icon: CheckCircle,
              color: "bg-emerald-100 text-emerald-700",
            },
            {
              label: "Avg Score",
              value: `${avgPct}%`,
              icon: Clock,
              color: "bg-amber-100 text-amber-700",
            },
          ].map(({ label, value, icon: Icon, color }) => (
            <div
              key={label}
              className="card-elevated p-4 flex items-center gap-3"
            >
              <div
                className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${color}`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <p className="font-bold font-display text-xl text-foreground">
                  {value}
                </p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {isLoading ? (
        <SectionLoader />
      ) : results.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 gap-3"
          data-ocid="student-results.empty_state"
        >
          <Award className="h-12 w-12 text-muted-foreground/40" />
          <h3 className="font-display font-semibold text-foreground">
            No results yet
          </h3>
          <p className="text-sm text-muted-foreground">
            Complete an exam to see your results here.
          </p>
        </div>
      ) : (
        <div className="space-y-4" data-ocid="student-results.list">
          {results.map((result, i) => {
            const exam = examMap.get(result.examId.toString());
            return (
              <motion.div
                key={`${result.examId}-${i}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <div
                  className="card-elevated p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-md transition-smooth"
                  data-ocid={`student-results.item.${i + 1}`}
                >
                  <div
                    className={`h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      result.passed ? "bg-emerald-100" : "bg-red-100"
                    }`}
                  >
                    {result.passed ? (
                      <CheckCircle className="h-6 w-6 text-emerald-600" />
                    ) : (
                      <XCircle className="h-6 w-6 text-destructive" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-foreground">
                      {exam?.title ?? `Exam #${result.examId}`}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Submitted: {formatDate(result.submittedAt)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-6 items-center">
                    <div className="text-center">
                      <p className="font-bold font-display text-lg text-foreground">
                        {result.score.toString()}/
                        {result.totalQuestions.toString()}
                      </p>
                      <p className="text-xs text-muted-foreground">Correct</p>
                    </div>
                    <div className="text-center">
                      <p
                        className={`font-bold font-display text-lg ${result.passed ? "text-emerald-600" : "text-destructive"}`}
                      >
                        {result.percentage.toFixed(1)}%
                      </p>
                      <p className="text-xs text-muted-foreground">Score</p>
                    </div>
                    <span
                      className={`status-badge text-sm ${result.passed ? "status-success" : "status-destructive"}`}
                    >
                      {result.passed ? "Passed" : "Failed"}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        navigate({
                          to: `/student/exams/${result.examId.toString()}/result` as "/",
                        })
                      }
                      data-ocid={`student-results.view_detail.${i + 1}`}
                    >
                      Details
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
