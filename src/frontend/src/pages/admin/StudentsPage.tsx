import { Input } from "@/components/ui/input";
import {
  GraduationCap,
  Mail,
  Search,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import { SectionLoader } from "../../components/LoadingSpinner";
import { useListStudents } from "../../hooks/useBackend";

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const CGPA_RANGES = [
  { label: "All", min: 0, max: 10 },
  { label: "≥ 8.0", min: 8.0, max: 10 },
  { label: "6–8", min: 6.0, max: 7.99 },
  { label: "< 6.0", min: 0, max: 5.99 },
];

export default function AdminStudentsPage() {
  const { data: students = [], isLoading } = useListStudents();
  const [search, setSearch] = useState("");
  const [cgpaRange, setCgpaRange] = useState(0); // index into CGPA_RANGES

  const filtered = useMemo(() => {
    const range = CGPA_RANGES[cgpaRange];
    return students.filter((s) => {
      const matchSearch =
        !search ||
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.email.toLowerCase().includes(search.toLowerCase());
      const matchCgpa = s.cgpa >= range.min && s.cgpa <= range.max;
      return matchSearch && matchCgpa;
    });
  }, [students, search, cgpaRange]);

  return (
    <div
      className="p-6 max-w-6xl mx-auto space-y-6"
      data-ocid="admin-students.page"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Students
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {students.length} registered student
            {students.length !== 1 ? "s" : ""}
          </p>
        </div>
        {/* Summary chips */}
        <div className="hidden sm:flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
            <Users className="h-3.5 w-3.5" />
            {students.length} Total
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[oklch(0.62_0.17_142)]/15 text-[oklch(0.38_0.17_142)] text-xs font-semibold">
            <GraduationCap className="h-3.5 w-3.5" />
            {students.filter((s) => s.cgpa >= 8.0).length} High CGPA
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            data-ocid="admin-students.search_input"
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground flex-shrink-0" />
          {CGPA_RANGES.map((range, i) => (
            <button
              type="button"
              key={range.label}
              onClick={() => setCgpaRange(i)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-smooth ${
                cgpaRange === i
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-foreground border-border hover:bg-muted/40"
              }`}
              data-ocid={`admin-students.cgpa_filter.${i}`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <SectionLoader />
      ) : students.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 gap-3"
          data-ocid="admin-students.empty_state"
        >
          <Users className="h-12 w-12 text-muted-foreground/50" />
          <h3 className="font-display font-semibold text-foreground">
            No students registered
          </h3>
          <p className="text-sm text-muted-foreground">
            Students will appear here after they register.
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-16 gap-3"
          data-ocid="admin-students.no_match_state"
        >
          <Search className="h-10 w-10 text-muted-foreground/40" />
          <p className="text-sm text-muted-foreground">
            No students match your search criteria.
          </p>
        </div>
      ) : (
        <div className="card-elevated overflow-hidden">
          <table className="w-full text-sm" data-ocid="admin-students.table">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="text-left px-5 py-3 font-semibold text-muted-foreground w-10">
                  #
                </th>
                <th className="text-left px-5 py-3 font-semibold text-muted-foreground">
                  Student
                </th>
                <th className="text-left px-5 py-3 font-semibold text-muted-foreground hidden md:table-cell">
                  Email
                </th>
                <th className="text-right px-5 py-3 font-semibold text-muted-foreground">
                  CGPA
                </th>
                <th className="text-left px-5 py-3 font-semibold text-muted-foreground hidden lg:table-cell">
                  Registered
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((student, i) => {
                const cgpaColor =
                  student.cgpa >= 8.0
                    ? "text-[oklch(0.38_0.17_142)]"
                    : student.cgpa >= 6.0
                      ? "text-foreground"
                      : "text-destructive";
                return (
                  <tr
                    key={student.userId.toString()}
                    className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                    data-ocid={`admin-students.item.${i + 1}`}
                  >
                    <td className="px-5 py-3.5 text-muted-foreground">
                      {i + 1}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-semibold text-primary">
                            {student.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span className="font-medium text-foreground">
                          {student.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <Mail className="h-3.5 w-3.5 flex-shrink-0" />
                        <span className="truncate">{student.email}</span>
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <span
                        className={`flex items-center justify-end gap-1 font-semibold ${cgpaColor}`}
                      >
                        <GraduationCap className="h-3.5 w-3.5 flex-shrink-0 opacity-60" />
                        {student.cgpa.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground hidden lg:table-cell">
                      {formatDate(student.registrationDate)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="px-5 py-3 border-t border-border bg-muted/20 text-xs text-muted-foreground">
            Showing {filtered.length} of {students.length} students
          </div>
        </div>
      )}
    </div>
  );
}
