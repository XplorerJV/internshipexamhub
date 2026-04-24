import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";
import { useSaveProfile } from "../hooks/useBackend";
import { UserRole } from "../types";
import type { StudentProfileInput } from "../types";

interface FormErrors {
  name?: string;
  email?: string;
  cgpa?: string;
}

export default function RegisterPage() {
  const {
    isAuthenticated,
    handleLogin,
    isInitializing,
    profile,
    profileLoading,
    role,
    roleLoading,
  } = useAuth();
  const navigate = useNavigate();
  const saveProfile = useSaveProfile();

  const [form, setForm] = useState<StudentProfileInput>({
    name: "",
    email: "",
    cgpa: 0,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [saveError, setSaveError] = useState<string | null>(null);

  // Redirect if already has a profile
  useEffect(() => {
    if (!isAuthenticated || profileLoading || roleLoading) return;
    if (profile !== null) {
      if (role === UserRole.admin) {
        navigate({ to: "/admin" });
      } else {
        navigate({ to: "/student" });
      }
    }
  }, [isAuthenticated, profile, profileLoading, role, roleLoading, navigate]);

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = "Full name is required";
    else if (form.name.trim().length < 2)
      errs.name = "Name must be at least 2 characters";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email address";
    if (form.cgpa < 0 || form.cgpa > 10)
      errs.cgpa = "CGPA must be between 0 and 10";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSaveError(null);
    try {
      await saveProfile.mutateAsync({
        name: form.name.trim(),
        email: form.email.trim(),
        cgpa: form.cgpa,
      });
      navigate({ to: "/student" });
    } catch {
      setSaveError("Failed to save profile. Please try again.");
    }
  };

  if (isInitializing || profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner size="lg" label="Loading..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <div className="card-elevated p-8 max-w-sm w-full text-center">
          <h2 className="font-display text-xl font-bold text-foreground mb-2">
            Authentication Required
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            Please sign in with Internet Identity to create your profile.
          </p>
          <Button
            onClick={handleLogin}
            disabled={isInitializing}
            className="w-full"
            data-ocid="register.login_button"
          >
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-background p-6"
      data-ocid="register.page"
    >
      <div className="w-full max-w-lg">
        <div className="text-center mb-6">
          <div className="h-14 w-14 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-primary-foreground"
              aria-hidden="true"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Complete Your Profile
          </h1>
          <p className="text-sm text-muted-foreground mt-1.5">
            Set up your student profile to start exploring internships.
          </p>
        </div>

        <div className="card-elevated p-8">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Full Name */}
            <div className="space-y-1.5">
              <Label htmlFor="name" className="text-sm font-medium">
                Full Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="e.g. Arjun Sharma"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                onBlur={validate}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                data-ocid="register.name_input"
              />
              {errors.name && (
                <p
                  id="name-error"
                  className="text-xs text-destructive"
                  data-ocid="register.name.field_error"
                >
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address <span className="text-destructive">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="e.g. arjun@example.com"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                onBlur={validate}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                data-ocid="register.email_input"
              />
              {errors.email && (
                <p
                  id="email-error"
                  className="text-xs text-destructive"
                  data-ocid="register.email.field_error"
                >
                  {errors.email}
                </p>
              )}
            </div>

            {/* CGPA */}
            <div className="space-y-1.5">
              <Label htmlFor="cgpa" className="text-sm font-medium">
                CGPA <span className="text-destructive">*</span>
                <span className="text-muted-foreground font-normal ml-1 text-xs">
                  (out of 10)
                </span>
              </Label>
              <Input
                id="cgpa"
                type="number"
                min={0}
                max={10}
                step={0.01}
                placeholder="e.g. 8.5"
                value={form.cgpa === 0 ? "" : form.cgpa}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    cgpa: Number.parseFloat(e.target.value) || 0,
                  }))
                }
                onBlur={validate}
                aria-invalid={!!errors.cgpa}
                aria-describedby={errors.cgpa ? "cgpa-error" : undefined}
                data-ocid="register.cgpa_input"
              />
              {errors.cgpa && (
                <p
                  id="cgpa-error"
                  className="text-xs text-destructive"
                  data-ocid="register.cgpa.field_error"
                >
                  {errors.cgpa}
                </p>
              )}
            </div>

            {/* Server error */}
            {saveError && (
              <div
                className="p-3 rounded-lg bg-destructive/10 border border-destructive/20"
                data-ocid="register.error_state"
              >
                <p className="text-sm text-destructive">{saveError}</p>
              </div>
            )}

            <Button
              type="submit"
              disabled={saveProfile.isPending}
              className="w-full h-11 font-semibold"
              data-ocid="register.submit_button"
            >
              {saveProfile.isPending ? (
                <>
                  <LoadingSpinner size="sm" className="mr-2" />
                  Saving...
                </>
              ) : (
                "Create Profile"
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
