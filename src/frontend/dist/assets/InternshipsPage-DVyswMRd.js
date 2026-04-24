import { q as useListInternships, m as useListCompanies, Q as useCreateInternship, R as useUpdateInternship, T as useDeleteInternship, r as reactExports, j as jsxRuntimeExports, d as Button, S as SectionLoader, e as Briefcase, o as Users, k as Label, I as Input } from "./index-Dpc21FcZ.js";
import { C as ConfirmModal, P as Plus, a as Pencil, T as Trash2 } from "./ConfirmModal-q30SuA-a.js";
import { u as useToast, T as ToastContainer } from "./useToast-BczO7hgM.js";
import { D as DollarSign } from "./dollar-sign-CCiROz9w.js";
import "./info-xo3nZ1-R.js";
import "./triangle-alert-Bktyk-QD.js";
import "./circle-alert-DrBDwDy8.js";
import "./circle-check-big-o_E_Hqc6.js";
const EMPTY_FORM = {
  title: "",
  description: "",
  requiredCGPA: 6,
  stipend: 10000n,
  slots: 5n,
  companyId: ""
};
function InternshipForm({
  initial,
  companies,
  onSave,
  onCancel,
  loading
}) {
  const [form, setForm] = reactExports.useState(initial);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const handleSubmit = () => {
    if (!form.companyId) return;
    onSave({
      title: form.title,
      description: form.description,
      requiredCGPA: Number(form.requiredCGPA),
      stipend: BigInt(form.stipend),
      slots: BigInt(form.slots),
      companyId: BigInt(form.companyId)
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated p-5 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "i-title", children: "Title *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "i-title",
            value: form.title,
            onChange: set("title"),
            placeholder: "e.g. Frontend Developer Intern",
            "data-ocid": "internship-form.title_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "i-company", children: "Company *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            id: "i-company",
            value: form.companyId,
            onChange: set("companyId"),
            className: "w-full rounded-md border border-input bg-background px-3 py-2 text-sm",
            "data-ocid": "internship-form.company_select",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select company" }),
              companies.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id.toString(), children: c.name }, c.id.toString()))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "i-cgpa", children: "Min CGPA *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "i-cgpa",
            type: "number",
            step: "0.1",
            min: "0",
            max: "10",
            value: form.requiredCGPA,
            onChange: set("requiredCGPA"),
            "data-ocid": "internship-form.cgpa_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "i-stipend", children: "Stipend (₹/month) *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "i-stipend",
            type: "number",
            min: "0",
            value: form.stipend.toString(),
            onChange: set("stipend"),
            "data-ocid": "internship-form.stipend_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "i-slots", children: "Available Slots *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "i-slots",
            type: "number",
            min: "1",
            value: form.slots.toString(),
            onChange: set("slots"),
            "data-ocid": "internship-form.slots_input"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "i-desc", children: "Description" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          id: "i-desc",
          rows: 3,
          className: "w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
          value: form.description,
          onChange: set("description"),
          "data-ocid": "internship-form.description_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 justify-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: onCancel,
          "data-ocid": "internship-form.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          onClick: handleSubmit,
          disabled: loading || !form.title.trim() || !form.companyId,
          "data-ocid": "internship-form.save_button",
          children: loading ? "Saving..." : "Save Internship"
        }
      )
    ] })
  ] });
}
function AdminInternshipsPage() {
  const { data: internships = [], isLoading } = useListInternships();
  const { data: companies = [] } = useListCompanies();
  const create = useCreateInternship();
  const update = useUpdateInternship();
  const remove = useDeleteInternship();
  const { toasts, toast, removeToast } = useToast();
  const [showForm, setShowForm] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const companyMap = new Map(companies.map((c) => [c.id.toString(), c]));
  const handleCreate = async (input) => {
    await create.mutateAsync(input);
    toast.success("Internship created");
    setShowForm(false);
  };
  const handleUpdate = async (input) => {
    if (!editing) return;
    await update.mutateAsync({ id: editing.id, input });
    toast.success("Internship updated");
    setEditing(null);
  };
  const handleDelete = async () => {
    if (deleteTarget === null) return;
    await remove.mutateAsync(deleteTarget);
    toast.success("Internship deleted");
    setDeleteTarget(null);
  };
  const toEditForm = (i) => ({
    title: i.title,
    description: i.description,
    requiredCGPA: i.requiredCGPA,
    stipend: i.stipend,
    slots: i.slots,
    companyId: i.companyId.toString()
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-6xl mx-auto space-y-6",
      "data-ocid": "admin-internships.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ToastContainer, { toasts, onRemove: removeToast }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ConfirmModal,
          {
            isOpen: deleteTarget !== null,
            title: "Delete Internship",
            description: "This will permanently remove the internship posting.",
            confirmLabel: "Delete",
            variant: "destructive",
            onConfirm: handleDelete,
            onCancel: () => setDeleteTarget(null)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Internships" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
              internships.length,
              " postings"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              onClick: () => {
                setShowForm(true);
                setEditing(null);
              },
              "data-ocid": "admin-internships.add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1.5" }),
                " Add Internship"
              ]
            }
          )
        ] }),
        showForm && !editing && /* @__PURE__ */ jsxRuntimeExports.jsx(
          InternshipForm,
          {
            initial: EMPTY_FORM,
            companies,
            onSave: handleCreate,
            onCancel: () => setShowForm(false),
            loading: create.isPending
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLoader, {}) : internships.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-20 gap-3",
            "data-ocid": "admin-internships.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "h-12 w-12 text-muted-foreground/50" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No internships posted yet." })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-elevated overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", "data-ocid": "admin-internships.table", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 font-semibold text-muted-foreground", children: "Title" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 font-semibold text-muted-foreground hidden md:table-cell", children: "Company" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-5 py-3 font-semibold text-muted-foreground hidden sm:table-cell", children: "CGPA" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-5 py-3 font-semibold text-muted-foreground hidden lg:table-cell", children: "Stipend" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-5 py-3 font-semibold text-muted-foreground hidden sm:table-cell", children: "Slots" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-right font-semibold text-muted-foreground", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: internships.map((internship, i) => {
            const company = companyMap.get(internship.companyId.toString());
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: `border-b border-border last:border-0 hover:bg-muted/20 transition-colors ${(editing == null ? void 0 : editing.id) === internship.id ? "hidden" : ""}`,
                  "data-ocid": `admin-internships.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "h-4 w-4 text-muted-foreground" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground truncate max-w-[180px]", children: internship.title })
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-muted-foreground hidden md:table-cell", children: (company == null ? void 0 : company.name) ?? "—" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-right hidden sm:table-cell", children: internship.requiredCGPA.toFixed(1) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-right hidden lg:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center justify-end gap-1 text-muted-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-3.5 w-3.5" }),
                      "₹",
                      Number(internship.stipend).toLocaleString()
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-right hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center justify-end gap-1 text-muted-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3.5 w-3.5" }),
                      internship.slots.toString()
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          variant: "ghost",
                          size: "icon",
                          onClick: () => setEditing(internship),
                          "aria-label": "Edit",
                          "data-ocid": `admin-internships.edit_button.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-4 w-4" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          variant: "ghost",
                          size: "icon",
                          onClick: () => setDeleteTarget(internship.id),
                          className: "text-destructive hover:text-destructive",
                          "aria-label": "Delete",
                          "data-ocid": `admin-internships.delete_button.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
                        }
                      )
                    ] }) })
                  ]
                },
                internship.id.toString()
              ),
              (editing == null ? void 0 : editing.id) === internship.id && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 6, className: "px-5 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                InternshipForm,
                {
                  initial: toEditForm(internship),
                  companies,
                  onSave: handleUpdate,
                  onCancel: () => setEditing(null),
                  loading: update.isPending
                }
              ) }) }, `edit-${internship.id}`)
            ] });
          }) })
        ] }) })
      ]
    }
  );
}
export {
  AdminInternshipsPage as default
};
