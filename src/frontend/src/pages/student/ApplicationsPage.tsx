import { Briefcase, Building2, Calendar, FileText } from "lucide-react";
import { motion } from "motion/react";
import { SectionLoader } from "../../components/LoadingSpinner";
import { StatusBadge } from "../../components/StatusBadge";
import {
  useListCompanies,
  useListInternships,
  useListMyApplications,
} from "../../hooks/useBackend";

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function StudentApplicationsPage() {
  const { data: applications = [], isLoading } = useListMyApplications();
  const { data: internships = [] } = useListInternships();
  const { data: companies = [] } = useListCompanies();

  const internshipMap = new Map(internships.map((i) => [i.id.toString(), i]));
  const companyMap = new Map(companies.map((c) => [c.id.toString(), c]));

  return (
    <div
      className="p-6 max-w-5xl mx-auto space-y-6"
      data-ocid="student-applications.page"
    >
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-2xl font-bold text-foreground">
          My Applications
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track the status of all your internship applications.
        </p>
      </motion.div>

      {isLoading ? (
        <SectionLoader />
      ) : applications.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 gap-3"
          data-ocid="student-applications.empty_state"
        >
          <FileText className="h-12 w-12 text-muted-foreground/40" />
          <h3 className="font-display font-semibold text-foreground">
            No applications yet
          </h3>
          <p className="text-sm text-muted-foreground">
            Browse internships and apply to get started.
          </p>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {/* Desktop table */}
          <div className="card-elevated overflow-hidden hidden md:block">
            <table
              className="w-full text-sm"
              data-ocid="student-applications.table"
            >
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="text-left px-5 py-3 font-semibold text-muted-foreground">
                    #
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-muted-foreground">
                    Internship
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-muted-foreground">
                    Company
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-muted-foreground">
                    Applied On
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app, i) => {
                  const internship = internshipMap.get(
                    app.internshipId.toString(),
                  );
                  const company = internship
                    ? companyMap.get(internship.companyId.toString())
                    : undefined;
                  return (
                    <tr
                      key={app.id.toString()}
                      className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                      data-ocid={`student-applications.item.${i + 1}`}
                    >
                      <td className="px-5 py-3.5 text-muted-foreground">
                        {i + 1}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <span className="font-medium text-foreground">
                            {internship?.title ??
                              `Internship #${app.internshipId}`}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Building2 className="h-3.5 w-3.5 flex-shrink-0" />
                          {company?.name ?? "—"}
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="h-3.5 w-3.5 flex-shrink-0" />
                          {formatDate(app.appliedAt)}
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={app.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden card-elevated overflow-hidden divide-y divide-border">
            {applications.map((app, i) => {
              const internship = internshipMap.get(app.internshipId.toString());
              const company = internship
                ? companyMap.get(internship.companyId.toString())
                : undefined;
              return (
                <div
                  key={app.id.toString()}
                  className="px-4 py-4 space-y-2"
                  data-ocid={`student-applications.item.${i + 1}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium text-sm text-foreground truncate">
                      {internship?.title ?? `Internship #${app.internshipId}`}
                    </p>
                    <StatusBadge status={app.status} />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {company?.name ?? "—"} · {formatDate(app.appliedAt)}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
