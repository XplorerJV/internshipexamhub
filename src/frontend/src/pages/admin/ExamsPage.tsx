import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  BookOpen,
  CheckCircle,
  ChevronLeft,
  HelpCircle,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { ConfirmModal } from "../../components/ConfirmModal";
import { SectionLoader } from "../../components/LoadingSpinner";
import { ToastContainer } from "../../components/Toast";
import {
  useAddQuestion,
  useCreateExam,
  useDeleteQuestion,
  useGetExam,
  useListExamQuestions,
  useListExams,
  useUpdateExam,
  useUpdateQuestion,
} from "../../hooks/useBackend";
import { useToast } from "../../hooks/useToast";
import type {
  Exam,
  ExamId,
  ExamInput,
  Question,
  QuestionId,
  QuestionInput,
} from "../../types";

// ─── Question Form ──────────────────────────────────────────────────────────────
const EMPTY_Q: Omit<QuestionInput, "examId"> = {
  text: "",
  optionA: "",
  optionB: "",
  optionC: "",
  optionD: "",
  correctOption: 0n,
};

function QuestionForm({
  initial,
  examId,
  onSave,
  onCancel,
  loading,
}: {
  initial: typeof EMPTY_Q;
  examId: ExamId;
  onSave: (v: QuestionInput) => void;
  onCancel: () => void;
  loading: boolean;
}) {
  const [form, setForm] = useState(initial);
  const set =
    (k: keyof typeof EMPTY_Q) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div className="card-elevated p-5 space-y-4 border-l-4 border-l-primary">
      <div className="space-y-1.5">
        <Label>Question Text *</Label>
        <textarea
          rows={2}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          value={form.text}
          onChange={set("text")}
          placeholder="Enter question..."
          data-ocid="question-form.text_input"
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {(["optionA", "optionB", "optionC", "optionD"] as const).map(
          (opt, i) => (
            <div key={opt} className="space-y-1">
              <Label htmlFor={opt} className="text-xs">
                Option {String.fromCharCode(65 + i)}
              </Label>
              <Input
                id={opt}
                value={form[opt]}
                onChange={set(opt)}
                placeholder={`Option ${String.fromCharCode(65 + i)}`}
                data-ocid={`question-form.${opt}_input`}
              />
            </div>
          ),
        )}
      </div>
      <div className="space-y-1.5">
        <Label>Correct Answer *</Label>
        <div className="flex gap-2">
          {["A", "B", "C", "D"].map((l, i) => (
            <Button
              type="button"
              key={l}
              size="sm"
              variant={form.correctOption === BigInt(i) ? "default" : "outline"}
              onClick={() =>
                setForm((f) => ({ ...f, correctOption: BigInt(i) }))
              }
              data-ocid={`question-form.correct_${l}`}
            >
              {l}
            </Button>
          ))}
        </div>
      </div>
      <div className="flex gap-3 justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          data-ocid="question-form.cancel_button"
        >
          Cancel
        </Button>
        <Button
          type="button"
          onClick={() => onSave({ ...form, examId })}
          disabled={loading || !form.text.trim()}
          data-ocid="question-form.save_button"
        >
          {loading ? "Saving..." : "Save Question"}
        </Button>
      </div>
    </div>
  );
}

// ─── Exam Detail (questions management) ─────────────────────────────────────────
function ExamDetail({
  examId,
  onBack,
}: { examId: ExamId; onBack: () => void }) {
  const { data: exam } = useGetExam(examId);
  const { data: questions = [], isLoading } = useListExamQuestions(examId);
  const addQ = useAddQuestion();
  const updateQ = useUpdateQuestion();
  const deleteQ = useDeleteQuestion();
  const { toasts, toast, removeToast } = useToast();
  const [showAdd, setShowAdd] = useState(false);
  const [editingQ, setEditingQ] = useState<Question | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<QuestionId | null>(null);

  const handleAdd = async (input: QuestionInput) => {
    await addQ.mutateAsync(input);
    toast.success("Question added");
    setShowAdd(false);
  };

  const handleUpdate = async (input: QuestionInput) => {
    if (!editingQ) return;
    await updateQ.mutateAsync({ id: editingQ.id, input });
    toast.success("Question updated");
    setEditingQ(null);
  };

  const handleDelete = async () => {
    if (deleteTarget === null || !exam) return;
    await deleteQ.mutateAsync({ id: deleteTarget, examId: exam.id });
    toast.success("Question deleted");
    setDeleteTarget(null);
  };

  const toEditQ = (q: Question): typeof EMPTY_Q => ({
    text: q.text,
    optionA: q.optionA,
    optionB: q.optionB,
    optionC: q.optionC,
    optionD: q.optionD,
    correctOption: q.correctOption,
  });

  return (
    <div className="space-y-6">
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      <ConfirmModal
        isOpen={deleteTarget !== null}
        title="Delete Question"
        description="Are you sure you want to delete this question?"
        confirmLabel="Delete"
        variant="destructive"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onBack}
          data-ocid="exam-detail.back_button"
        >
          <ChevronLeft className="h-4 w-4 mr-1" /> Back
        </Button>
        <div>
          <h2 className="font-display font-bold text-foreground">
            {exam?.title ?? "Exam"}
          </h2>
          <p className="text-xs text-muted-foreground">
            {questions.length} question{questions.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="flex justify-end">
        <Button
          type="button"
          onClick={() => {
            setShowAdd(true);
            setEditingQ(null);
          }}
          data-ocid="exam-detail.add_question_button"
        >
          <Plus className="h-4 w-4 mr-1.5" /> Add Question
        </Button>
      </div>

      {showAdd && !editingQ && (
        <QuestionForm
          initial={EMPTY_Q}
          examId={examId}
          onSave={handleAdd}
          onCancel={() => setShowAdd(false)}
          loading={addQ.isPending}
        />
      )}

      {isLoading ? (
        <SectionLoader />
      ) : questions.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-16 gap-3"
          data-ocid="exam-detail.questions.empty_state"
        >
          <HelpCircle className="h-10 w-10 text-muted-foreground/50" />
          <p className="text-sm text-muted-foreground">
            No questions added yet. Add questions to activate this exam.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {questions.map((q, i) =>
            editingQ?.id === q.id ? (
              <QuestionForm
                key={q.id.toString()}
                initial={toEditQ(q)}
                examId={examId}
                onSave={handleUpdate}
                onCancel={() => setEditingQ(null)}
                loading={updateQ.isPending}
              />
            ) : (
              <div
                key={q.id.toString()}
                className="card-elevated p-4 space-y-3"
                data-ocid={`exam-detail.question.item.${i + 1}`}
              >
                <div className="flex justify-between gap-3">
                  <p className="font-medium text-foreground flex-1 min-w-0">
                    <span className="text-muted-foreground mr-2">
                      Q{i + 1}.
                    </span>
                    {q.text}
                  </p>
                  <div className="flex gap-1.5 flex-shrink-0">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => setEditingQ(q)}
                      aria-label="Edit"
                      data-ocid={`exam-detail.edit_question.${i + 1}`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive"
                      onClick={() => setDeleteTarget(q.id)}
                      aria-label="Delete"
                      data-ocid={`exam-detail.delete_question.${i + 1}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {[
                    { l: "A", t: q.optionA },
                    { l: "B", t: q.optionB },
                    { l: "C", t: q.optionC },
                    { l: "D", t: q.optionD },
                  ].map(({ l, t }, idx) => (
                    <div
                      key={l}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${BigInt(idx) === q.correctOption ? "bg-success/10 border border-success/30" : "bg-muted/30"}`}
                    >
                      {BigInt(idx) === q.correctOption && (
                        <CheckCircle className="h-3.5 w-3.5 text-success" />
                      )}
                      <span className="font-medium text-xs">{l}.</span> {t}
                    </div>
                  ))}
                </div>
              </div>
            ),
          )}
        </div>
      )}
    </div>
  );
}

// ─── Exam Form ──────────────────────────────────────────────────────────────────
const EMPTY_EXAM: ExamInput = {
  title: "",
  description: "",
  durationMinutes: 30n,
  totalQuestions: 10n,
  isActive: false,
};

function ExamForm({
  initial,
  onSave,
  onCancel,
  loading,
}: {
  initial: ExamInput;
  onSave: (v: ExamInput) => void;
  onCancel: () => void;
  loading: boolean;
}) {
  const [form, setForm] = useState(initial);
  return (
    <div className="card-elevated p-5 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="e-title">Exam Title *</Label>
          <Input
            id="e-title"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            placeholder="e.g. JavaScript Assessment"
            data-ocid="exam-form.title_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="e-dur">Duration (minutes)</Label>
          <Input
            id="e-dur"
            type="number"
            min="5"
            value={form.durationMinutes.toString()}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                durationMinutes: BigInt(e.target.value) || 30n,
              }))
            }
            data-ocid="exam-form.duration_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="e-total">Total Questions</Label>
          <Input
            id="e-total"
            type="number"
            min="1"
            value={form.totalQuestions.toString()}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                totalQuestions: BigInt(e.target.value) || 10n,
              }))
            }
            data-ocid="exam-form.total_questions_input"
          />
        </div>
        <div className="flex items-center gap-3 pt-6">
          <Switch
            id="e-active"
            checked={form.isActive}
            onCheckedChange={(v) => setForm((f) => ({ ...f, isActive: v }))}
            data-ocid="exam-form.active_switch"
          />
          <Label htmlFor="e-active">Active (visible to students)</Label>
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="e-desc">Description</Label>
        <textarea
          id="e-desc"
          rows={2}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          value={form.description}
          onChange={(e) =>
            setForm((f) => ({ ...f, description: e.target.value }))
          }
          data-ocid="exam-form.description_input"
        />
      </div>
      <div className="flex gap-3 justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          data-ocid="exam-form.cancel_button"
        >
          Cancel
        </Button>
        <Button
          type="button"
          onClick={() => onSave(form)}
          disabled={loading || !form.title.trim()}
          data-ocid="exam-form.save_button"
        >
          {loading ? "Saving..." : "Save Exam"}
        </Button>
      </div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────────
export default function AdminExamsPage() {
  const { data: exams = [], isLoading } = useListExams();
  const create = useCreateExam();
  const updateExam = useUpdateExam();
  const { toasts, toast, removeToast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Exam | null>(null);
  const [viewExamId, setViewExamId] = useState<ExamId | null>(null);

  const handleCreate = async (input: ExamInput) => {
    const id = (await create.mutateAsync(input)) as ExamId;
    toast.success("Exam created");
    setShowForm(false);
    setViewExamId(id);
  };

  const handleUpdate = async (input: ExamInput) => {
    if (!editing) return;
    await updateExam.mutateAsync({ id: editing.id, input });
    toast.success("Exam updated");
    setEditing(null);
  };

  if (viewExamId !== null) {
    return (
      <div
        className="p-6 max-w-4xl mx-auto"
        data-ocid="admin-exams.detail.page"
      >
        <ToastContainer toasts={toasts} onRemove={removeToast} />
        <ExamDetail examId={viewExamId} onBack={() => setViewExamId(null)} />
      </div>
    );
  }

  return (
    <div
      className="p-6 max-w-5xl mx-auto space-y-6"
      data-ocid="admin-exams.page"
    >
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Exams
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {exams.length} exams configured
          </p>
        </div>
        <Button
          type="button"
          onClick={() => {
            setShowForm(true);
            setEditing(null);
          }}
          data-ocid="admin-exams.add_button"
        >
          <Plus className="h-4 w-4 mr-1.5" /> Create Exam
        </Button>
      </div>

      {showForm && !editing && (
        <ExamForm
          initial={EMPTY_EXAM}
          onSave={handleCreate}
          onCancel={() => setShowForm(false)}
          loading={create.isPending}
        />
      )}

      {isLoading ? (
        <SectionLoader />
      ) : exams.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 gap-3"
          data-ocid="admin-exams.empty_state"
        >
          <BookOpen className="h-12 w-12 text-muted-foreground/50" />
          <p className="text-sm text-muted-foreground">No exams created yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {exams.map((exam, i) =>
            editing?.id === exam.id ? (
              <ExamForm
                key={exam.id.toString()}
                initial={{
                  title: exam.title,
                  description: exam.description,
                  durationMinutes: exam.durationMinutes,
                  totalQuestions: exam.totalQuestions,
                  isActive: exam.isActive,
                }}
                onSave={handleUpdate}
                onCancel={() => setEditing(null)}
                loading={updateExam.isPending}
              />
            ) : (
              <div
                key={exam.id.toString()}
                className="card-elevated p-5 flex items-center gap-4"
                data-ocid={`admin-exams.item.${i + 1}`}
              >
                <div
                  className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${exam.isActive ? "bg-success/15" : "bg-muted"}`}
                >
                  <BookOpen
                    className={`h-5 w-5 ${exam.isActive ? "text-success" : "text-muted-foreground"}`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-display font-semibold text-foreground">
                      {exam.title}
                    </h3>
                    <Badge
                      variant={exam.isActive ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {exam.isActive ? "Active" : "Draft"}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {exam.totalQuestions.toString()} questions ·{" "}
                    {exam.durationMinutes.toString()} min
                  </p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setViewExamId(exam.id)}
                    data-ocid={`admin-exams.manage_button.${i + 1}`}
                  >
                    Manage Questions
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setEditing(exam)}
                    aria-label="Edit exam"
                    data-ocid={`admin-exams.edit_button.${i + 1}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ),
          )}
        </div>
      )}
    </div>
  );
}
