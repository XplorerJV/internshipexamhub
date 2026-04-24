import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Award, Info, Mail, Save, User } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../../hooks/useAuth";
import { useSaveProfile } from "../../hooks/useBackend";
import type { StudentProfileInput } from "../../types";

interface FormErrors {
  name?: string;
  email?: string;
  cgpa?: string;
}

function validateForm(values: StudentProfileInput): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Enter a valid email address.";
  if (values.cgpa < 0 || values.cgpa > 10)
    errors.cgpa = "CGPA must be between 0.00 and 10.00.";
  return errors;
}

export default function StudentProfilePage() {
  const { profile, profileLoading } = useAuth();
  const saveProfile = useSaveProfile();

  const [form, setForm] = useState<StudentProfileInput>({
    name: "",
    email: "",
    cgpa: 0,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (profile) {
      setForm({ name: profile.name, email: profile.email, cgpa: profile.cgpa });
    }
  }, [profile]);

  function handleChange(
    field: keyof StudentProfileInput,
    value: string | number,
  ) {
    const updated = { ...form, [field]: value };
    setForm(updated);
    if (touched[field]) {
      setErrors(validateForm(updated));
    }
  }

  function handleBlur(field: string) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateForm(form));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const allTouched = { name: true, email: true, cgpa: true };
    setTouched(allTouched);
    const newErrors = validateForm(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      await saveProfile.mutateAsync(form);
      toast.success("Profile updated successfully!");
    } catch {
      toast.error("Failed to save profile. Please try again.");
    }
  }

  const isDirty = profile
    ? form.name !== profile.name ||
      form.email !== profile.email ||
      form.cgpa !== profile.cgpa
    : false;

  return (
    <div
      className="p-6 max-w-2xl mx-auto space-y-6"
      data-ocid="student-profile.page"
    >
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-2xl font-bold text-foreground">
          My Profile
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your personal details and academic information.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="card-elevated">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-display font-semibold flex items-center gap-2">
              <User className="w-4 h-4 text-primary" />
              Personal Information
            </CardTitle>
            <CardDescription>
              Your CGPA determines eligibility for internships — keep it up to
              date.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            {profileLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-40" />
                <Skeleton className="h-9 w-32" />
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Name */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="profile-name"
                    className="flex items-center gap-1.5 text-sm font-medium"
                  >
                    <User className="w-3.5 h-3.5" /> Full Name
                  </Label>
                  <Input
                    id="profile-name"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    onBlur={() => handleBlur("name")}
                    placeholder="e.g. Arjun Sharma"
                    aria-invalid={!!errors.name}
                    className={
                      errors.name && touched.name ? "border-destructive" : ""
                    }
                    data-ocid="student-profile.name.input"
                  />
                  {errors.name && touched.name && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="student-profile.name.field_error"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="profile-email"
                    className="flex items-center gap-1.5 text-sm font-medium"
                  >
                    <Mail className="w-3.5 h-3.5" /> Email Address
                  </Label>
                  <Input
                    id="profile-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    onBlur={() => handleBlur("email")}
                    placeholder="you@university.edu"
                    aria-invalid={!!errors.email}
                    className={
                      errors.email && touched.email ? "border-destructive" : ""
                    }
                    data-ocid="student-profile.email.input"
                  />
                  {errors.email && touched.email && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="student-profile.email.field_error"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* CGPA */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="profile-cgpa"
                    className="flex items-center gap-1.5 text-sm font-medium"
                  >
                    <Award className="w-3.5 h-3.5" /> CGPA (0.0 – 10.0)
                  </Label>
                  <Input
                    id="profile-cgpa"
                    type="number"
                    step="0.01"
                    min="0"
                    max="10"
                    value={form.cgpa}
                    onChange={(e) =>
                      handleChange(
                        "cgpa",
                        Number.parseFloat(e.target.value) || 0,
                      )
                    }
                    onBlur={() => handleBlur("cgpa")}
                    aria-invalid={!!errors.cgpa}
                    className={`w-36 ${errors.cgpa && touched.cgpa ? "border-destructive" : ""}`}
                    data-ocid="student-profile.cgpa.input"
                  />
                  {errors.cgpa && touched.cgpa && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="student-profile.cgpa.field_error"
                    >
                      {errors.cgpa}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Info className="w-3 h-3" />
                    Higher CGPA unlocks more internship opportunities.
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-border">
                  <Button
                    type="submit"
                    disabled={saveProfile.isPending || !isDirty}
                    className="gap-2"
                    data-ocid="student-profile.save.submit_button"
                  >
                    {saveProfile.isPending ? (
                      <span data-ocid="student-profile.save.loading_state">
                        Saving…
                      </span>
                    ) : (
                      <>
                        <Save className="w-4 h-4" /> Save Changes
                      </>
                    )}
                  </Button>
                  {saveProfile.isSuccess && !isDirty && (
                    <span
                      className="text-sm text-emerald-600 font-medium"
                      data-ocid="student-profile.save.success_state"
                    >
                      ✓ Profile saved
                    </span>
                  )}
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Account Info */}
      {profile && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="card-elevated bg-muted/30">
            <CardContent className="p-4 space-y-2">
              <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                Account Details
              </p>
              <div className="grid gap-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Registered</span>
                  <span className="text-foreground">
                    {new Date(
                      Number(profile.registrationDate / 1_000_000n),
                    ).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-muted-foreground">Principal ID</span>
                  <code className="font-mono text-xs text-foreground break-all bg-background rounded px-2 py-1">
                    {profile.userId.toString()}
                  </code>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
