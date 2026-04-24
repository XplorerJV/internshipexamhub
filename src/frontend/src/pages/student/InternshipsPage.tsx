import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Briefcase, DollarSign, MapPin, Search, Users } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { SectionLoader } from "../../components/LoadingSpinner";
import { useAuth } from "../../hooks/useAuth";
import {
  useApplyForInternship,
  useListCompanies,
  useListEligibleInternships,
  useListMyApplications,
} from "../../hooks/useBackend";
import type { Company, Internship } from "../../types";

function InternshipCard({
  internship,
  company,
  onApply,
  hasApplied,
  isApplying,
  index,
}: {
  internship: Internship;
  company?: Company;
  onApply: () => void;
  hasApplied: boolean;
  isApplying: boolean;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      data-ocid={`student-internships.item.${index + 1}`}
    >
      <div className="card-elevated p-5 flex flex-col gap-4 hover:shadow-md hover:border-primary/30 transition-smooth h-full">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-semibold text-foreground truncate">
              {internship.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-0.5">
              {company?.name ?? "Company"}
            </p>
          </div>
          <Badge variant="secondary" className="flex-shrink-0 text-xs">
            CGPA {internship.requiredCGPA.toFixed(1)}+
          </Badge>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 flex-1">
          {internship.description}
        </p>

        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
          {company?.location && (
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-primary/70" />
              {company.location}
            </span>
          )}
          <span className="flex items-center gap-1">
            <DollarSign className="h-3.5 w-3.5 text-emerald-600" />₹
            {Number(internship.stipend).toLocaleString()}/mo
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5 text-primary/70" />
            {internship.slots.toString()} slots
          </span>
        </div>

        <Button
          type="button"
          onClick={onApply}
          disabled={hasApplied || isApplying}
          variant={hasApplied ? "outline" : "default"}
          className="w-full"
          data-ocid={`student-internships.apply_button.${index + 1}`}
        >
          {isApplying
            ? "Applying…"
            : hasApplied
              ? "✓ Already Applied"
              : "Apply Now"}
        </Button>
      </div>
    </motion.div>
  );
}

export default function StudentInternshipsPage() {
  const { profile } = useAuth();
  const { data: internships = [], isLoading } = useListEligibleInternships(
    profile?.cgpa,
  );
  const { data: companies = [] } = useListCompanies();
  const { data: myApps = [] } = useListMyApplications();
  const apply = useApplyForInternship();
  const [search, setSearch] = useState("");
  const [applyingId, setApplyingId] = useState<bigint | null>(null);

  const companyMap = new Map(companies.map((c) => [c.id.toString(), c]));
  const appliedSet = new Set(myApps.map((a) => a.internshipId.toString()));

  const filtered = internships.filter(
    (i) =>
      i.title.toLowerCase().includes(search.toLowerCase()) ||
      companyMap
        .get(i.companyId.toString())
        ?.name.toLowerCase()
        .includes(search.toLowerCase()),
  );

  const handleApply = async (internship: Internship) => {
    setApplyingId(internship.id);
    try {
      type ApplyResult =
        | { __kind__: "ok"; ok: bigint }
        | { __kind__: "notFound"; notFound: null }
        | { __kind__: "duplicate"; duplicate: null };
      const result = (await apply.mutateAsync(internship.id)) as ApplyResult;
      if (result.__kind__ === "ok") {
        toast.success("Application submitted!", {
          description: `Applied to ${internship.title}`,
        });
      } else if (result.__kind__ === "duplicate") {
        toast.warning("Already applied", {
          description: "You have already applied for this internship.",
        });
      } else {
        toast.error("Not found", {
          description: "This internship is no longer available.",
        });
      }
    } catch {
      toast.error("Failed to apply. Please try again.");
    } finally {
      setApplyingId(null);
    }
  };

  return (
    <div
      className="p-6 max-w-7xl mx-auto space-y-6"
      data-ocid="student-internships.page"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Available Internships
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Showing internships for CGPA ≥{" "}
            <strong className="text-foreground">
              {profile?.cgpa?.toFixed(2) ?? "—"}
            </strong>
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search by title or company…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            data-ocid="student-internships.search_input"
          />
        </div>
      </motion.div>

      {isLoading ? (
        <SectionLoader />
      ) : filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 gap-3"
          data-ocid="student-internships.empty_state"
        >
          <Briefcase className="h-12 w-12 text-muted-foreground/40" />
          <h3 className="font-display font-semibold text-foreground">
            No internships found
          </h3>
          <p className="text-sm text-muted-foreground text-center max-w-xs">
            {search
              ? "Try a different search term."
              : "No eligible internships available for your CGPA at this time."}
          </p>
        </div>
      ) : (
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          data-ocid="student-internships.list"
        >
          {filtered.map((internship, i) => (
            <InternshipCard
              key={internship.id.toString()}
              internship={internship}
              company={companyMap.get(internship.companyId.toString())}
              onApply={() => handleApply(internship)}
              hasApplied={appliedSet.has(internship.id.toString())}
              isApplying={applyingId === internship.id}
              index={i}
            />
          ))}
        </div>
      )}

      {!isLoading && filtered.length > 0 && (
        <p className="text-xs text-muted-foreground text-center">
          {filtered.length} internship{filtered.length !== 1 ? "s" : ""} shown
          {" · "}
          {appliedSet.size} applied
        </p>
      )}
    </div>
  );
}
