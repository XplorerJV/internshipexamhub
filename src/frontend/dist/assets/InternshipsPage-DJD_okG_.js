import { u as useAuth, b as useListEligibleInternships, m as useListCompanies, a as useListMyApplications, n as useApplyForInternship, r as reactExports, j as jsxRuntimeExports, I as Input, S as SectionLoader, e as Briefcase, B as Badge, o as Users, d as Button } from "./index-Dpc21FcZ.js";
import { u as ue } from "./index-CnFkvxEB.js";
import { m as motion } from "./proxy-wc-Epku5.js";
import { S as Search } from "./search-bYw2c96i.js";
import { M as MapPin } from "./map-pin-CoYXzDDy.js";
import { D as DollarSign } from "./dollar-sign-CCiROz9w.js";
function InternshipCard({
  internship,
  company,
  onApply,
  hasApplied,
  isApplying,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.06 },
      "data-ocid": `student-internships.item.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated p-5 flex flex-col gap-4 hover:shadow-md hover:border-primary/30 transition-smooth h-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground truncate", children: internship.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: (company == null ? void 0 : company.name) ?? "Company" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "flex-shrink-0 text-xs", children: [
            "CGPA ",
            internship.requiredCGPA.toFixed(1),
            "+"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-2 flex-1", children: internship.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 text-xs text-muted-foreground", children: [
          (company == null ? void 0 : company.location) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5 text-primary/70" }),
            company.location
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-3.5 w-3.5 text-emerald-600" }),
            "₹",
            Number(internship.stipend).toLocaleString(),
            "/mo"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3.5 w-3.5 text-primary/70" }),
            internship.slots.toString(),
            " slots"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            onClick: onApply,
            disabled: hasApplied || isApplying,
            variant: hasApplied ? "outline" : "default",
            className: "w-full",
            "data-ocid": `student-internships.apply_button.${index + 1}`,
            children: isApplying ? "Applying…" : hasApplied ? "✓ Already Applied" : "Apply Now"
          }
        )
      ] })
    }
  );
}
function StudentInternshipsPage() {
  var _a;
  const { profile } = useAuth();
  const { data: internships = [], isLoading } = useListEligibleInternships(
    profile == null ? void 0 : profile.cgpa
  );
  const { data: companies = [] } = useListCompanies();
  const { data: myApps = [] } = useListMyApplications();
  const apply = useApplyForInternship();
  const [search, setSearch] = reactExports.useState("");
  const [applyingId, setApplyingId] = reactExports.useState(null);
  const companyMap = new Map(companies.map((c) => [c.id.toString(), c]));
  const appliedSet = new Set(myApps.map((a) => a.internshipId.toString()));
  const filtered = internships.filter(
    (i) => {
      var _a2;
      return i.title.toLowerCase().includes(search.toLowerCase()) || ((_a2 = companyMap.get(i.companyId.toString())) == null ? void 0 : _a2.name.toLowerCase().includes(search.toLowerCase()));
    }
  );
  const handleApply = async (internship) => {
    setApplyingId(internship.id);
    try {
      const result = await apply.mutateAsync(internship.id);
      if (result.__kind__ === "ok") {
        ue.success("Application submitted!", {
          description: `Applied to ${internship.title}`
        });
      } else if (result.__kind__ === "duplicate") {
        ue.warning("Already applied", {
          description: "You have already applied for this internship."
        });
      } else {
        ue.error("Not found", {
          description: "This internship is no longer available."
        });
      }
    } catch {
      ue.error("Failed to apply. Please try again.");
    } finally {
      setApplyingId(null);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-7xl mx-auto space-y-6",
      "data-ocid": "student-internships.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -12 },
            animate: { opacity: 1, y: 0 },
            className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Available Internships" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
                  "Showing internships for CGPA ≥",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: ((_a = profile == null ? void 0 : profile.cgpa) == null ? void 0 : _a.toFixed(2)) ?? "—" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full sm:w-72", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: "Search by title or company…",
                    value: search,
                    onChange: (e) => setSearch(e.target.value),
                    className: "pl-9",
                    "data-ocid": "student-internships.search_input"
                  }
                )
              ] })
            ]
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLoader, {}) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-20 gap-3",
            "data-ocid": "student-internships.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "h-12 w-12 text-muted-foreground/40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "No internships found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center max-w-xs", children: search ? "Try a different search term." : "No eligible internships available for your CGPA at this time." })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-5",
            "data-ocid": "student-internships.list",
            children: filtered.map((internship, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              InternshipCard,
              {
                internship,
                company: companyMap.get(internship.companyId.toString()),
                onApply: () => handleApply(internship),
                hasApplied: appliedSet.has(internship.id.toString()),
                isApplying: applyingId === internship.id,
                index: i
              },
              internship.id.toString()
            ))
          }
        ),
        !isLoading && filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-center", children: [
          filtered.length,
          " internship",
          filtered.length !== 1 ? "s" : "",
          " shown",
          " · ",
          appliedSet.size,
          " applied"
        ] })
      ]
    }
  );
}
export {
  StudentInternshipsPage as default
};
