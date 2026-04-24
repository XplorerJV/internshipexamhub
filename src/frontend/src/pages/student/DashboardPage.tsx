import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  Award,
  BookOpen,
  Briefcase,
  FileText,
  GraduationCap,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { SectionLoader } from "../../components/LoadingSpinner";
import { StatusBadge } from "../../components/StatusBadge";
import { useAuth } from "../../hooks/useAuth";
import {
  useListEligibleInternships,
  useListMyApplications,
  useListMyExamResults,
} from "../../hooks/useBackend";
import { ApplicationStatus } from "../../types";

function StatCard({
  icon: Icon,
  label,
  value,
  color,
  loading,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  color: string;
  loading?: boolean;
}) {
  return (
    <Card className="card-elevated hover:shadow-md transition-smooth">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div>
            {loading ? (
              <Skeleton className="h-7 w-12" />
            ) : (
              <p className="text-2xl font-bold font-display text-foreground">
                {value}
              </p>
            )}
            <p className="text-sm text-muted-foreground mt-1">{label}</p>
          </div>
          <div
            className={`h-11 w-11 rounded-xl flex items-center justify-center ${color}`}
          >
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function StudentDashboard() {
  const { profile } = useAuth();
  const { data: applications = [], isLoading: appsLoading } =
    useListMyApplications();
  const { data: eligible = [], isLoading: intLoading } =
    useListEligibleInternships(profile?.cgpa);
  const { data: results = [] } = useListMyExamResults();

  const pendingApps = applications.filter(
    (a) => a.status === ApplicationStatus.Pending,
  ).length;
  const selectedApps = applications.filter(
    (a) => a.status === ApplicationStatus.Selected,
  ).length;

  return (
    <div
      className="p-6 max-w-7xl mx-auto space-y-8"
      data-ocid="student-dashboard.page"
    >
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-primary via-primary/90 to-primary/70 rounded-xl p-6 text-primary-foreground shadow-md"
        data-ocid="student-dashboard.welcome.card"
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-primary-foreground/70 text-xs font-semibold uppercase tracking-widest mb-1">
              Student Portal
            </p>
            <h1 className="font-display text-2xl font-bold">
              Welcome back, {profile?.name?.split(" ")[0] ?? "Student"}!
            </h1>
            <p className="text-primary-foreground/80 text-sm mt-1">
              {profile?.email}
              {profile?.cgpa !== undefined && (
                <>
                  {" "}
                  &nbsp;·&nbsp; CGPA: <strong>{profile.cgpa.toFixed(2)}</strong>
                </>
              )}
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <Badge className="bg-primary-foreground/15 text-primary-foreground border-primary-foreground/25 text-xs">
              {eligible.length} eligible internship
              {eligible.length !== 1 ? "s" : ""}
            </Badge>
            <Button
              asChild
              size="sm"
              variant="secondary"
              data-ocid="student-dashboard.explore_link"
            >
              <Link to="/student/internships">
                <TrendingUp className="h-3.5 w-3.5 mr-1.5" /> Explore Now
              </Link>
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        data-ocid="student-dashboard.stats.section"
      >
        {[
          {
            icon: Briefcase,
            label: "Eligible Internships",
            value: eligible.length,
            color: "bg-primary/10 text-primary",
            loading: intLoading,
          },
          {
            icon: FileText,
            label: "My Applications",
            value: applications.length,
            color: "bg-secondary text-secondary-foreground",
            loading: appsLoading,
          },
          {
            icon: GraduationCap,
            label: "Pending Reviews",
            value: pendingApps,
            color: "bg-warning/15 text-warning",
            loading: appsLoading,
          },
          {
            icon: Award,
            label: "Offers Received",
            value: selectedApps,
            color: "bg-success/15 text-success",
            loading: appsLoading,
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      {/* Two-column layout */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Applications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="card-elevated h-full">
            <CardHeader className="border-b border-border pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-base font-display font-semibold flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-primary" />
                Recent Applications
              </CardTitle>
              <Link
                to="/student/applications"
                className="text-xs text-primary hover:underline font-medium"
                data-ocid="student-dashboard.all_apps_link"
              >
                View all →
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              {appsLoading ? (
                <SectionLoader />
              ) : applications.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center py-10 text-center"
                  data-ocid="student-dashboard.applications.empty_state"
                >
                  <FileText className="h-8 w-8 text-muted-foreground/40 mb-2" />
                  <p className="text-sm text-muted-foreground">
                    No applications yet
                  </p>
                  <Link
                    to="/student/internships"
                    className="text-sm text-primary hover:underline mt-1"
                  >
                    Browse internships →
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {applications.slice(0, 5).map((app, i) => (
                    <li
                      key={app.id.toString()}
                      className="px-5 py-3.5 flex items-center justify-between hover:bg-muted/20 transition-colors"
                      data-ocid={`student-dashboard.application.item.${i + 1}`}
                    >
                      <p className="text-sm text-foreground font-medium truncate">
                        Application #{app.internshipId.toString()}
                      </p>
                      <StatusBadge status={app.status} />
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* My Exam Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="card-elevated h-full">
            <CardHeader className="border-b border-border pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-base font-display font-semibold flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" />
                Exam Results
              </CardTitle>
              <Link
                to="/student/results"
                className="text-xs text-primary hover:underline font-medium"
                data-ocid="student-dashboard.all_results_link"
              >
                View all →
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              {results.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center py-10 text-center"
                  data-ocid="student-dashboard.results.empty_state"
                >
                  <Award className="h-8 w-8 text-muted-foreground/40 mb-2" />
                  <p className="text-sm text-muted-foreground">
                    No exams taken yet
                  </p>
                  <Link
                    to="/student/exams"
                    className="text-sm text-primary hover:underline mt-1"
                  >
                    Take an exam →
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {results.slice(0, 5).map((r, i) => (
                    <li
                      key={`${r.examId}-${i}`}
                      className="px-5 py-3.5 flex items-center justify-between hover:bg-muted/20 transition-colors"
                      data-ocid={`student-dashboard.result.item.${i + 1}`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm text-foreground font-medium">
                          Exam #{r.examId.toString()}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {r.score.toString()}/{r.totalQuestions.toString()}{" "}
                          correct
                        </p>
                      </div>
                      <span
                        className={`status-badge ${r.passed ? "status-success" : "status-destructive"}`}
                      >
                        {r.passed ? "Passed" : "Failed"} —{" "}
                        {r.percentage.toFixed(0)}%
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        data-ocid="student-dashboard.quick_actions.section"
      >
        {[
          {
            label: "Update Profile",
            path: "/student/profile",
            icon: GraduationCap,
            desc: "Edit your name, email & CGPA",
          },
          {
            label: "Browse Internships",
            path: "/student/internships",
            icon: Briefcase,
            desc: `${eligible.length} positions available`,
          },
          {
            label: "Take Exam",
            path: "/student/exams",
            icon: BookOpen,
            desc: "Active exams ready for you",
          },
        ].map((action, i) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.label}
              to={action.path as "/"}
              data-ocid={`student-dashboard.quick_action.${i + 1}`}
            >
              <Card className="card-elevated cursor-pointer hover:shadow-md hover:border-primary/40 transition-smooth group">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors shrink-0">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">
                      {action.label}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {action.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </motion.div>
    </div>
  );
}
