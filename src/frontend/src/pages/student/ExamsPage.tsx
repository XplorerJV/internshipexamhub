import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { BookOpen, CheckSquare, Clock } from "lucide-react";
import { motion } from "motion/react";
import { SectionLoader } from "../../components/LoadingSpinner";
import { useGetMyExamResult, useListExams } from "../../hooks/useBackend";
import type { Exam } from "../../types";

function ExamCard({ exam, index }: { exam: Exam; index: number }) {
  const navigate = useNavigate();
  const { data: result } = useGetMyExamResult(exam.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      data-ocid={`student-exams.item.${index + 1}`}
    >
      <div className="card-elevated p-5 flex flex-col gap-4 hover:shadow-md transition-smooth h-full">
        <div className="flex items-start justify-between">
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-foreground">
              {exam.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
              {exam.description}
            </p>
          </div>
          <Badge
            variant={exam.isActive ? "default" : "secondary"}
            className="shrink-0 ml-2"
          >
            {exam.isActive ? "Active" : "Inactive"}
          </Badge>
        </div>

        <div className="flex gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-primary" />
            {exam.durationMinutes.toString()} min
          </span>
          <span className="flex items-center gap-1">
            <CheckSquare className="h-3.5 w-3.5 text-primary" />
            {exam.totalQuestions.toString()} questions
          </span>
        </div>

        {result ? (
          <div
            className={`text-sm px-3 py-2.5 rounded-lg border ${
              result.passed
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-red-50 border-red-200 text-destructive"
            }`}
          >
            <span className="font-semibold">
              {result.passed ? "✓ Passed" : "✗ Failed"}
            </span>
            {" — "}
            Score: {result.score.toString()}/{result.totalQuestions.toString()}{" "}
            ({result.percentage.toFixed(1)}%)
            <Button
              variant="ghost"
              size="sm"
              className="ml-2 h-auto py-0 px-1 text-xs"
              onClick={() =>
                navigate({
                  to: `/student/exams/${exam.id.toString()}/result` as "/",
                })
              }
              data-ocid={`student-exams.view_result.${index + 1}`}
            >
              View details →
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            onClick={() =>
              navigate({ to: `/student/exams/${exam.id.toString()}` as "/" })
            }
            disabled={!exam.isActive}
            className="w-full"
            data-ocid={`student-exams.start_button.${index + 1}`}
          >
            {exam.isActive ? "Start Exam" : "Not Available"}
          </Button>
        )}
      </div>
    </motion.div>
  );
}

export default function StudentExamsPage() {
  const { data: exams = [], isLoading } = useListExams();

  return (
    <div
      className="p-6 max-w-7xl mx-auto space-y-6"
      data-ocid="student-exams.page"
    >
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-2xl font-bold text-foreground">
          Online Exams
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Take scheduled exams. Each exam is timed and auto-submitted when the
          timer ends.
        </p>
      </motion.div>

      {isLoading ? (
        <SectionLoader />
      ) : exams.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 gap-3"
          data-ocid="student-exams.empty_state"
        >
          <BookOpen className="h-12 w-12 text-muted-foreground/40" />
          <h3 className="font-display font-semibold text-foreground">
            No exams available
          </h3>
          <p className="text-sm text-muted-foreground">
            Check back later for new exams.
          </p>
        </div>
      ) : (
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          data-ocid="student-exams.list"
        >
          {exams.map((exam, i) => (
            <ExamCard key={exam.id.toString()} exam={exam} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
