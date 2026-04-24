import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { BarChart3, CheckCircle2, Search, XCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { SectionLoader } from "../../components/LoadingSpinner";
import {
  useListAllResults,
  useListExams,
  useListStudents,
} from "../../hooks/useBackend";

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminReportsPage() {
  const { data: results = [], isLoading } = useListAllResults();
  const { data: students = [] } = useListStudents();
  const { data: exams = [] } = useListExams();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "pass" | "fail">("all");

  const studentMap = useMemo(
    () => new Map(students.map((s) => [s.userId.toString(), s])),
    [students],
  );
  const examMap = useMemo(
    () => new Map(exams.map((e) => [e.id.toString(), e])),
    [exams],
  );

  const filtered = useMemo(() => {
    return results.filter((r) => {
      const student = studentMap.get(r.studentId.toString());
      const exam = examMap.get(r.examId.toString());
      const matchesSearch =
        !search ||
        student?.name.toLowerCase().includes(search.toLowerCase()) ||
        student?.email.toLowerCase().includes(search.toLowerCase()) ||
        exam?.title.toLowerCase().includes(search.toLowerCase());
      const matchesFilter =
        filter === "all" || (filter === "pass" ? r.passed : !r.passed);
      return matchesSearch && matchesFilter;
    });
  }, [results, search, filter, studentMap, examMap]);

  const passCount = results.filter((r) => r.passed).length;
  const failCount = results.length - passCount;
  const avgPct =
    results.length > 0
      ? (
          results.reduce((sum, r) => sum + r.percentage, 0) / results.length
        ).toFixed(1)
      : "—";

  return (
    <div
      className="p-6 max-w-6xl mx-auto space-y-6"
      data-ocid="admin-reports.page"
    >
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Exam Reports
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          All student exam results and performance analytics.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Attempts",
            value: results.length,
            color: "bg-primary/10 text-primary",
            ocid: "admin-reports.stat.total",
          },
          {
            label: "Passed",
            value: passCount,
            color: "bg-[oklch(0.62_0.17_142)]/15 text-[oklch(0.38_0.17_142)]",
            ocid: "admin-reports.stat.passed",
          },
          {
            label: "Failed",
            value: failCount,
            color: "bg-destructive/10 text-destructive",
            ocid: "admin-reports.stat.failed",
          },
          {
            label: "Avg. Score",
            value: `${avgPct}%`,
            color: "bg-[oklch(0.65_0.18_56)]/15 text-[oklch(0.45_0.18_56)]",
            ocid: "admin-reports.stat.avg",
          },
        ].map(({ label, value, color, ocid }) => (
          <div
            key={label}
            className="card-elevated p-4 flex items-center gap-3"
            data-ocid={ocid}
          >
            <div
              className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}
            >
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xl font-bold font-display text-foreground">
                {value}
              </p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search by student or exam..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            data-ocid="admin-reports.search_input"
          />
        </div>
        <div className="flex gap-2">
          {(["all", "pass", "fail"] as const).map((f) => (
            <button
              type="button"
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-smooth ${
                filter === f
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-foreground border-border hover:bg-muted/40"
              }`}
              data-ocid={`admin-reports.filter.${f}`}
            >
              {f === "all" ? "All" : f === "pass" ? "Passed" : "Failed"}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {isLoading ? (
        <SectionLoader />
      ) : results.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 gap-3"
          data-ocid="admin-reports.empty_state"
        >
          <BarChart3 className="h-12 w-12 text-muted-foreground/50" />
          <h3 className="font-display font-semibold text-foreground">
            No results yet
          </h3>
          <p className="text-sm text-muted-foreground">
            Exam results will appear here after students complete exams.
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-16 gap-3"
          data-ocid="admin-reports.no_match_state"
        >
          <Search className="h-10 w-10 text-muted-foreground/40" />
          <p className="text-sm text-muted-foreground">
            No results match your search.
          </p>
        </div>
      ) : (
        <div className="card-elevated overflow-hidden">
          <table className="w-full text-sm" data-ocid="admin-reports.table">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="text-left px-5 py-3 font-semibold text-muted-foreground">
                  Student
                </th>
                <th className="text-left px-5 py-3 font-semibold text-muted-foreground hidden md:table-cell">
                  Exam
                </th>
                <th className="text-right px-5 py-3 font-semibold text-muted-foreground">
                  Score
                </th>
                <th className="text-right px-5 py-3 font-semibold text-muted-foreground hidden sm:table-cell">
                  Percentage
                </th>
                <th className="text-center px-5 py-3 font-semibold text-muted-foreground">
                  Result
                </th>
                <th className="text-left px-5 py-3 font-semibold text-muted-foreground hidden lg:table-cell">
                  Submitted
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((result, i) => {
                const student = studentMap.get(result.studentId.toString());
                const exam = examMap.get(result.examId.toString());
                return (
                  <tr
                    key={`${result.studentId.toString()}-${result.examId.toString()}`}
                    className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                    data-ocid={`admin-reports.item.${i + 1}`}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-semibold text-primary">
                            {student?.name?.charAt(0).toUpperCase() ?? "?"}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-foreground truncate">
                            {student?.name ?? "Unknown"}
                          </p>
                          <p className="text-xs text-muted-foreground truncate hidden sm:block">
                            {student?.email ?? ""}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground hidden md:table-cell">
                      <span className="truncate max-w-[180px] block">
                        {exam?.title ?? "Unknown Exam"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold text-foreground">
                      {result.score.toString()}/
                      {result.totalQuestions.toString()}
                    </td>
                    <td className="px-5 py-3.5 text-right hidden sm:table-cell">
                      <span
                        className={`font-semibold ${result.passed ? "text-[oklch(0.38_0.17_142)]" : "text-destructive"}`}
                      >
                        {result.percentage.toFixed(1)}%
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      {result.passed ? (
                        <Badge
                          className="bg-[oklch(0.62_0.17_142)]/15 text-[oklch(0.38_0.17_142)] border-[oklch(0.62_0.17_142)]/30 gap-1"
                          variant="outline"
                          data-ocid={`admin-reports.pass_badge.${i + 1}`}
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          Pass
                        </Badge>
                      ) : (
                        <Badge
                          className="bg-destructive/10 text-destructive border-destructive/30 gap-1"
                          variant="outline"
                          data-ocid={`admin-reports.fail_badge.${i + 1}`}
                        >
                          <XCircle className="h-3 w-3" />
                          Fail
                        </Badge>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground hidden lg:table-cell text-xs">
                      {formatDate(result.submittedAt)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
