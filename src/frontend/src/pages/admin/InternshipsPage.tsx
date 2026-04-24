import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Briefcase,
  DollarSign,
  Pencil,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import { useState } from "react";
import { ConfirmModal } from "../../components/ConfirmModal";
import { SectionLoader } from "../../components/LoadingSpinner";
import { ToastContainer } from "../../components/Toast";
import {
  useCreateInternship,
  useDeleteInternship,
  useListCompanies,
  useListInternships,
  useUpdateInternship,
} from "../../hooks/useBackend";
import { useToast } from "../../hooks/useToast";
import type { Internship, InternshipId, InternshipInput } from "../../types";

const EMPTY_FORM: Omit<InternshipInput, "companyId"> & { companyId: string } = {
  title: "",
  description: "",
  requiredCGPA: 6.0,
  stipend: 10000n,
  slots: 5n,
  companyId: "",
};

function InternshipForm({
  initial,
  companies,
  onSave,
  onCancel,
  loading,
}: {
  initial: typeof EMPTY_FORM;
  companies: { id: bigint; name: string }[];
  onSave: (v: InternshipInput) => void;
  onCancel: () => void;
  loading: boolean;
}) {
  const [form, setForm] = useState(initial);
  const set =
    (k: string) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = () => {
    if (!form.companyId) return;
    onSave({
      title: form.title,
      description: form.description,
      requiredCGPA: Number(form.requiredCGPA),
      stipend: BigInt(form.stipend),
      slots: BigInt(form.slots),
      companyId: BigInt(form.companyId),
    });
  };

  return (
    <div className="card-elevated p-5 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="i-title">Title *</Label>
          <Input
            id="i-title"
            value={form.title}
            onChange={set("title")}
            placeholder="e.g. Frontend Developer Intern"
            data-ocid="internship-form.title_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="i-company">Company *</Label>
          <select
            id="i-company"
            value={form.companyId}
            onChange={set("companyId")}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            data-ocid="internship-form.company_select"
          >
            <option value="">Select company</option>
            {companies.map((c) => (
              <option key={c.id.toString()} value={c.id.toString()}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="i-cgpa">Min CGPA *</Label>
          <Input
            id="i-cgpa"
            type="number"
            step="0.1"
            min="0"
            max="10"
            value={form.requiredCGPA}
            onChange={set("requiredCGPA")}
            data-ocid="internship-form.cgpa_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="i-stipend">Stipend (₹/month) *</Label>
          <Input
            id="i-stipend"
            type="number"
            min="0"
            value={form.stipend.toString()}
            onChange={set("stipend")}
            data-ocid="internship-form.stipend_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="i-slots">Available Slots *</Label>
          <Input
            id="i-slots"
            type="number"
            min="1"
            value={form.slots.toString()}
            onChange={set("slots")}
            data-ocid="internship-form.slots_input"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="i-desc">Description</Label>
        <textarea
          id="i-desc"
          rows={3}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          value={form.description}
          onChange={set("description")}
          data-ocid="internship-form.description_input"
        />
      </div>
      <div className="flex gap-3 justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          data-ocid="internship-form.cancel_button"
        >
          Cancel
        </Button>
        <Button
          type="button"
          onClick={handleSubmit}
          disabled={loading || !form.title.trim() || !form.companyId}
          data-ocid="internship-form.save_button"
        >
          {loading ? "Saving..." : "Save Internship"}
        </Button>
      </div>
    </div>
  );
}

export default function AdminInternshipsPage() {
  const { data: internships = [], isLoading } = useListInternships();
  const { data: companies = [] } = useListCompanies();
  const create = useCreateInternship();
  const update = useUpdateInternship();
  const remove = useDeleteInternship();
  const { toasts, toast, removeToast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Internship | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<InternshipId | null>(null);
  const companyMap = new Map(companies.map((c) => [c.id.toString(), c]));

  const handleCreate = async (input: InternshipInput) => {
    await create.mutateAsync(input);
    toast.success("Internship created");
    setShowForm(false);
  };

  const handleUpdate = async (input: InternshipInput) => {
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

  const toEditForm = (i: Internship): typeof EMPTY_FORM => ({
    title: i.title,
    description: i.description,
    requiredCGPA: i.requiredCGPA,
    stipend: i.stipend,
    slots: i.slots,
    companyId: i.companyId.toString(),
  });

  return (
    <div
      className="p-6 max-w-6xl mx-auto space-y-6"
      data-ocid="admin-internships.page"
    >
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      <ConfirmModal
        isOpen={deleteTarget !== null}
        title="Delete Internship"
        description="This will permanently remove the internship posting."
        confirmLabel="Delete"
        variant="destructive"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Internships
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {internships.length} postings
          </p>
        </div>
        <Button
          type="button"
          onClick={() => {
            setShowForm(true);
            setEditing(null);
          }}
          data-ocid="admin-internships.add_button"
        >
          <Plus className="h-4 w-4 mr-1.5" /> Add Internship
        </Button>
      </div>

      {showForm && !editing && (
        <InternshipForm
          initial={EMPTY_FORM}
          companies={companies}
          onSave={handleCreate}
          onCancel={() => setShowForm(false)}
          loading={create.isPending}
        />
      )}

      {isLoading ? (
        <SectionLoader />
      ) : internships.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 gap-3"
          data-ocid="admin-internships.empty_state"
        >
          <Briefcase className="h-12 w-12 text-muted-foreground/50" />
          <p className="text-sm text-muted-foreground">
            No internships posted yet.
          </p>
        </div>
      ) : (
        <div className="card-elevated overflow-hidden">
          <table className="w-full text-sm" data-ocid="admin-internships.table">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="text-left px-5 py-3 font-semibold text-muted-foreground">
                  Title
                </th>
                <th className="text-left px-5 py-3 font-semibold text-muted-foreground hidden md:table-cell">
                  Company
                </th>
                <th className="text-right px-5 py-3 font-semibold text-muted-foreground hidden sm:table-cell">
                  CGPA
                </th>
                <th className="text-right px-5 py-3 font-semibold text-muted-foreground hidden lg:table-cell">
                  Stipend
                </th>
                <th className="text-right px-5 py-3 font-semibold text-muted-foreground hidden sm:table-cell">
                  Slots
                </th>
                <th className="px-5 py-3 text-right font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {internships.map((internship, i) => {
                const company = companyMap.get(internship.companyId.toString());
                return (
                  <>
                    <tr
                      key={internship.id.toString()}
                      className={`border-b border-border last:border-0 hover:bg-muted/20 transition-colors ${editing?.id === internship.id ? "hidden" : ""}`}
                      data-ocid={`admin-internships.item.${i + 1}`}
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium text-foreground truncate max-w-[180px]">
                            {internship.title}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-muted-foreground hidden md:table-cell">
                        {company?.name ?? "—"}
                      </td>
                      <td className="px-5 py-3.5 text-right hidden sm:table-cell">
                        {internship.requiredCGPA.toFixed(1)}
                      </td>
                      <td className="px-5 py-3.5 text-right hidden lg:table-cell">
                        <span className="flex items-center justify-end gap-1 text-muted-foreground">
                          <DollarSign className="h-3.5 w-3.5" />₹
                          {Number(internship.stipend).toLocaleString()}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right hidden sm:table-cell">
                        <span className="flex items-center justify-end gap-1 text-muted-foreground">
                          <Users className="h-3.5 w-3.5" />
                          {internship.slots.toString()}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex gap-2 justify-end">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => setEditing(internship)}
                            aria-label="Edit"
                            data-ocid={`admin-internships.edit_button.${i + 1}`}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => setDeleteTarget(internship.id)}
                            className="text-destructive hover:text-destructive"
                            aria-label="Delete"
                            data-ocid={`admin-internships.delete_button.${i + 1}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                    {editing?.id === internship.id && (
                      <tr key={`edit-${internship.id}`}>
                        <td colSpan={6} className="px-5 py-3">
                          <InternshipForm
                            initial={toEditForm(internship)}
                            companies={companies}
                            onSave={handleUpdate}
                            onCancel={() => setEditing(null)}
                            loading={update.isPending}
                          />
                        </td>
                      </tr>
                    )}
                  </>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
