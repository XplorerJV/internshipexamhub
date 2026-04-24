import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Building2, MapPin, Pencil, Plus, Trash2 } from "lucide-react";
import { Fragment, useState } from "react";
import { ConfirmModal } from "../../components/ConfirmModal";
import { SectionLoader } from "../../components/LoadingSpinner";
import { ToastContainer } from "../../components/Toast";
import {
  useCreateCompany,
  useDeleteCompany,
  useListCompanies,
  useUpdateCompany,
} from "../../hooks/useBackend";
import { useToast } from "../../hooks/useToast";
import type { Company, CompanyId, CompanyInput } from "../../types";

const EMPTY_FORM: CompanyInput = { name: "", description: "", location: "" };

function CompanyForm({
  initial,
  onSave,
  onCancel,
  loading,
}: {
  initial: CompanyInput;
  onSave: (v: CompanyInput) => void;
  onCancel: () => void;
  loading: boolean;
}) {
  const [form, setForm] = useState(initial);
  const set =
    (k: keyof CompanyInput) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));
  return (
    <div className="card-elevated p-5 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="c-name">Company Name *</Label>
          <Input
            id="c-name"
            value={form.name}
            onChange={set("name")}
            placeholder="e.g. Google"
            data-ocid="company-form.name_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="c-loc">Location *</Label>
          <Input
            id="c-loc"
            value={form.location}
            onChange={set("location")}
            placeholder="e.g. Bangalore, India"
            data-ocid="company-form.location_input"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="c-desc">Description</Label>
        <textarea
          id="c-desc"
          rows={3}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          value={form.description}
          onChange={set("description")}
          placeholder="Brief company overview..."
          data-ocid="company-form.description_input"
        />
      </div>
      <div className="flex gap-3 justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          data-ocid="company-form.cancel_button"
        >
          Cancel
        </Button>
        <Button
          type="button"
          onClick={() => onSave(form)}
          disabled={loading || !form.name.trim()}
          data-ocid="company-form.save_button"
        >
          {loading ? "Saving..." : "Save Company"}
        </Button>
      </div>
    </div>
  );
}

export default function AdminCompaniesPage() {
  const { data: companies = [], isLoading } = useListCompanies();
  const create = useCreateCompany();
  const update = useUpdateCompany();
  const remove = useDeleteCompany();
  const { toasts, toast, removeToast } = useToast();

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Company | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CompanyId | null>(null);

  const handleCreate = async (input: CompanyInput) => {
    await create.mutateAsync(input);
    toast.success("Company added", input.name);
    setShowForm(false);
  };

  const handleUpdate = async (input: CompanyInput) => {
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

  return (
    <div
      className="p-6 max-w-5xl mx-auto space-y-6"
      data-ocid="admin-companies.page"
    >
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      <ConfirmModal
        isOpen={deleteTarget !== null}
        title="Delete Company"
        description="This will permanently remove the company. This action cannot be undone."
        confirmLabel="Delete"
        variant="destructive"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Companies
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {companies.length} registered companies
          </p>
        </div>
        <Button
          type="button"
          onClick={() => {
            setShowForm(true);
            setEditing(null);
          }}
          data-ocid="admin-companies.add_button"
        >
          <Plus className="h-4 w-4 mr-1.5" /> Add Company
        </Button>
      </div>

      {showForm && !editing && (
        <CompanyForm
          initial={EMPTY_FORM}
          onSave={handleCreate}
          onCancel={() => setShowForm(false)}
          loading={create.isPending}
        />
      )}

      {isLoading ? (
        <SectionLoader />
      ) : companies.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 gap-3"
          data-ocid="admin-companies.empty_state"
        >
          <Building2 className="h-12 w-12 text-muted-foreground/50" />
          <h3 className="font-display font-semibold text-foreground">
            No companies yet
          </h3>
          <p className="text-sm text-muted-foreground">
            Add your first company to get started.
          </p>
        </div>
      ) : (
        <div className="card-elevated overflow-hidden">
          <table className="w-full text-sm" data-ocid="admin-companies.table">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="text-left px-5 py-3 font-semibold text-muted-foreground">
                  Company
                </th>
                <th className="text-left px-5 py-3 font-semibold text-muted-foreground hidden md:table-cell">
                  Location
                </th>
                <th className="text-left px-5 py-3 font-semibold text-muted-foreground hidden lg:table-cell">
                  Description
                </th>
                <th className="px-5 py-3 font-semibold text-muted-foreground text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {companies.map((company, i) => (
                <Fragment key={company.id.toString()}>
                  <tr
                    className={`border-b border-border last:border-0 hover:bg-muted/20 transition-colors ${editing?.id === company.id ? "hidden" : ""}`}
                    data-ocid={`admin-companies.item.${i + 1}`}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                          <Building2 className="h-3.5 w-3.5 text-secondary-foreground" />
                        </div>
                        <span className="font-medium text-foreground">
                          {company.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" />
                        {company.location}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground hidden lg:table-cell max-w-xs truncate">
                      {company.description}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex gap-2 justify-end">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => setEditing(company)}
                          aria-label="Edit company"
                          data-ocid={`admin-companies.edit_button.${i + 1}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeleteTarget(company.id)}
                          className="text-destructive hover:text-destructive"
                          aria-label="Delete company"
                          data-ocid={`admin-companies.delete_button.${i + 1}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                  {editing?.id === company.id && (
                    <tr key={`edit-${company.id}`}>
                      <td colSpan={4} className="px-5 py-3">
                        <CompanyForm
                          initial={{
                            name: company.name,
                            description: company.description,
                            location: company.location,
                          }}
                          onSave={handleUpdate}
                          onCancel={() => setEditing(null)}
                          loading={update.isPending}
                        />
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
