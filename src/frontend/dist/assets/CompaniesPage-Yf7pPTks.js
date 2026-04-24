import { m as useListCompanies, N as useCreateCompany, O as useUpdateCompany, P as useDeleteCompany, r as reactExports, j as jsxRuntimeExports, d as Button, S as SectionLoader, s as Building2, k as Label, I as Input } from "./index-Dpc21FcZ.js";
import { C as ConfirmModal, P as Plus, a as Pencil, T as Trash2 } from "./ConfirmModal-q30SuA-a.js";
import { u as useToast, T as ToastContainer } from "./useToast-BczO7hgM.js";
import { M as MapPin } from "./map-pin-CoYXzDDy.js";
import "./info-xo3nZ1-R.js";
import "./triangle-alert-Bktyk-QD.js";
import "./circle-alert-DrBDwDy8.js";
import "./circle-check-big-o_E_Hqc6.js";
const EMPTY_FORM = { name: "", description: "", location: "" };
function CompanyForm({
  initial,
  onSave,
  onCancel,
  loading
}) {
  const [form, setForm] = reactExports.useState(initial);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated p-5 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "c-name", children: "Company Name *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "c-name",
            value: form.name,
            onChange: set("name"),
            placeholder: "e.g. Google",
            "data-ocid": "company-form.name_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "c-loc", children: "Location *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "c-loc",
            value: form.location,
            onChange: set("location"),
            placeholder: "e.g. Bangalore, India",
            "data-ocid": "company-form.location_input"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "c-desc", children: "Description" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          id: "c-desc",
          rows: 3,
          className: "w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
          value: form.description,
          onChange: set("description"),
          placeholder: "Brief company overview...",
          "data-ocid": "company-form.description_input"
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
          "data-ocid": "company-form.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          onClick: () => onSave(form),
          disabled: loading || !form.name.trim(),
          "data-ocid": "company-form.save_button",
          children: loading ? "Saving..." : "Save Company"
        }
      )
    ] })
  ] });
}
function AdminCompaniesPage() {
  const { data: companies = [], isLoading } = useListCompanies();
  const create = useCreateCompany();
  const update = useUpdateCompany();
  const remove = useDeleteCompany();
  const { toasts, toast, removeToast } = useToast();
  const [showForm, setShowForm] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const handleCreate = async (input) => {
    await create.mutateAsync(input);
    toast.success("Company added", input.name);
    setShowForm(false);
  };
  const handleUpdate = async (input) => {
    if (!editing) return;
    await update.mutateAsync({ id: editing.id, input });
    toast.success("Company updated", input.name);
    setEditing(null);
  };
  const handleDelete = async () => {
    if (deleteTarget === null) return;
    await remove.mutateAsync(deleteTarget);
    toast.success("Company deleted");
    setDeleteTarget(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-5xl mx-auto space-y-6",
      "data-ocid": "admin-companies.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ToastContainer, { toasts, onRemove: removeToast }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ConfirmModal,
          {
            isOpen: deleteTarget !== null,
            title: "Delete Company",
            description: "This will permanently remove the company. This action cannot be undone.",
            confirmLabel: "Delete",
            variant: "destructive",
            onConfirm: handleDelete,
            onCancel: () => setDeleteTarget(null)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Companies" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
              companies.length,
              " registered companies"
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
              "data-ocid": "admin-companies.add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1.5" }),
                " Add Company"
              ]
            }
          )
        ] }),
        showForm && !editing && /* @__PURE__ */ jsxRuntimeExports.jsx(
          CompanyForm,
          {
            initial: EMPTY_FORM,
            onSave: handleCreate,
            onCancel: () => setShowForm(false),
            loading: create.isPending
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLoader, {}) : companies.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-20 gap-3",
            "data-ocid": "admin-companies.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-12 w-12 text-muted-foreground/50" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "No companies yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Add your first company to get started." })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-elevated overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", "data-ocid": "admin-companies.table", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 font-semibold text-muted-foreground", children: "Company" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 font-semibold text-muted-foreground hidden md:table-cell", children: "Location" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 font-semibold text-muted-foreground hidden lg:table-cell", children: "Description" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 font-semibold text-muted-foreground text-right", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: companies.map((company, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: `border-b border-border last:border-0 hover:bg-muted/20 transition-colors ${(editing == null ? void 0 : editing.id) === company.id ? "hidden" : ""}`,
                "data-ocid": `admin-companies.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-7 w-7 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-3.5 w-3.5 text-secondary-foreground" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: company.name })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 hidden md:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5" }),
                    company.location
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-muted-foreground hidden lg:table-cell max-w-xs truncate", children: company.description }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        variant: "ghost",
                        size: "icon",
                        onClick: () => setEditing(company),
                        "aria-label": "Edit company",
                        "data-ocid": `admin-companies.edit_button.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-4 w-4" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        variant: "ghost",
                        size: "icon",
                        onClick: () => setDeleteTarget(company.id),
                        className: "text-destructive hover:text-destructive",
                        "aria-label": "Delete company",
                        "data-ocid": `admin-companies.delete_button.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
                      }
                    )
                  ] }) })
                ]
              }
            ),
            (editing == null ? void 0 : editing.id) === company.id && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 4, className: "px-5 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              CompanyForm,
              {
                initial: {
                  name: company.name,
                  description: company.description,
                  location: company.location
                },
                onSave: handleUpdate,
                onCancel: () => setEditing(null),
                loading: update.isPending
              }
            ) }) }, `edit-${company.id}`)
          ] }, company.id.toString())) })
        ] }) })
      ]
    }
  );
}
export {
  AdminCompaniesPage as default
};
