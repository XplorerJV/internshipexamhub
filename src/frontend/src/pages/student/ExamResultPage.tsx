import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Trophy,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { LoadingSpinner } from "../../components/LoadingSpinner";
import {
  useGetExam,
  useGetMyExamResult,
  useListExamQuestions,
} from "../../hooks/useBackend";

export default function ExamResultPage() {
  const { examId } = useParams({ strict: false }) as { examId: string };
  const navigate = useNavigate();
  const examIdBig = examId ? BigInt(examId) : undefined;

  const { data: result, isLoading: resultLoading } =
    useGetMyExamResult(examIdBig);
  const { data: exam, isLoading: examLoading } = useGetExam(examIdBig);
  const { data: questions = [], isLoading: qLoading } =
    useListExamQuestions(examIdBig);

  const isLoading = resultLoading || examLoading || qLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size="lg" label="Loading result…" />
      </div>
    );
  }

  if (!result) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center">
        <AlertCircle className="h-12 w-12 text-muted-foreground/50" />
        <p className="font-display font-semibold text-foreground">
          Result not found
        </p>
        <p className="text-sm text-muted-foreground">
          You may not have taken this exam yet.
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

  const scoreLabel = `${result.score}/${result.totalQuestions}`;
  const percentage = result.percentage.toFixed(1);

  const optionLabels = ["A", "B", "C", "D"];

  return (
    <div
      className="p-4 sm:p-6 max-w-3xl mx-auto space-y-6"
      data-ocid="exam-result.page"
    >
      {/* Back */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate({ to: "/student/results" })}
        className="gap-1 -ml-2"
        data-ocid="exam-result.back.button"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Results
      </Button>

      {/* Result Summary Card */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card
          className={`card-elevated overflow-hidden border-2 ${
            result.passed ? "border-success/40" : "border-destructive/40"
          }`}
          data-ocid="exam-result.summary.card"
        >
          <div
            className={`px-6 py-5 ${
              result.passed
                ? "bg-gradient-to-r from-success to-success/80"
                : "bg-gradient-to-r from-destructive to-destructive/80"
            } text-white`}
          >
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                {result.passed ? (
                  <Trophy className="h-8 w-8 text-yellow-300" />
                ) : (
                  <XCircle className="h-8 w-8 text-white/80" />
                )}
                <div>
                  <p className="text-white/80 text-xs font-semibold uppercase tracking-wider">
                    Exam Result
                  </p>
                  <h1 className="font-display text-xl font-bold">
                    {exam?.title ?? `Exam #${examId}`}
                  </h1>
                </div>
              </div>
              <Badge
                className={`text-base font-bold px-4 py-2 ${
                  result.passed
                    ? "bg-white/20 text-white border-white/30"
                    : "bg-white/20 text-white border-white/30"
                }`}
              >
                {result.passed ? "PASSED" : "FAILED"}
              </Badge>
            </div>
          </div>

          <CardContent className="p-6">
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-3xl font-display font-bold text-foreground">
                  {scoreLabel}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Correct Answers
                </p>
              </div>
              <div>
                <p
                  className={`text-3xl font-display font-bold ${
                    result.passed ? "text-success" : "text-destructive"
                  }`}
                >
                  {percentage}%
                </p>
                <p className="text-xs text-muted-foreground mt-1">Percentage</p>
              </div>
              <div>
                <p className="text-3xl font-display font-bold text-foreground">
                  {new Date(
                    Number(result.submittedAt / 1_000_000n),
                  ).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                  })}
                </p>
                <p className="text-xs text-muted-foreground mt-1">Submitted</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Question Review */}
      {questions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="card-elevated">
            <CardHeader className="border-b border-border pb-3">
              <CardTitle className="text-base font-display font-semibold flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" />
                Question Review ({questions.length} questions)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div
                className="divide-y divide-border"
                data-ocid="exam-result.questions.list"
              >
                {questions.map((q, idx) => {
                  // Note: correctOption is 0-indexed bigint (0=A,1=B,2=C,3=D)
                  // correctOption may be undefined on QuestionPublic (student view)
                  const hasCorrect = q.correctOption != null;
                  const correctIdx = hasCorrect ? Number(q.correctOption) : -1;
                  const allOptions = [
                    q.optionA,
                    q.optionB,
                    q.optionC,
                    q.optionD,
                  ];

                  return (
                    <div
                      key={q.id.toString()}
                      className="p-4 sm:p-5"
                      data-ocid={`exam-result.question.item.${idx + 1}`}
                    >
                      <div className="flex items-start gap-2 mb-3">
                        <Badge
                          variant="secondary"
                          className="shrink-0 mt-0.5 text-xs"
                        >
                          Q{idx + 1}
                        </Badge>
                        <p className="text-sm font-medium text-foreground leading-relaxed">
                          {q.text}
                        </p>
                      </div>

                      <div className="grid gap-2 pl-8">
                        {allOptions.map((optText, optIdx) => {
                          const isCorrect = hasCorrect && optIdx === correctIdx;
                          const optKey = optionLabels[optIdx];
                          return (
                            <div
                              key={optKey}
                              className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm border ${
                                isCorrect
                                  ? "bg-success/10 border-success/40 text-success-foreground"
                                  : "bg-muted/30 border-border text-muted-foreground"
                              }`}
                            >
                              <span
                                className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
                                  isCorrect
                                    ? "bg-success text-white"
                                    : "bg-muted text-muted-foreground"
                                }`}
                              >
                                {optionLabels[optIdx]}
                              </span>
                              <span className="flex-1">{optText}</span>
                              {isCorrect && (
                                <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex items-center gap-3 flex-wrap"
      >
        <Button
          onClick={() => navigate({ to: "/student/exams" })}
          data-ocid="exam-result.back_to_exams.button"
        >
          Back to Exams
        </Button>
        <Button
          variant="outline"
          onClick={() => navigate({ to: "/student/results" })}
          data-ocid="exam-result.all_results.button"
        >
          All Results
        </Button>
      </motion.div>
    </div>
  );
}
