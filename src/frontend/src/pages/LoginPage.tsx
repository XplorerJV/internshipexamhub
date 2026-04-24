import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";
import { UserRole } from "../types";

export default function LoginPage() {
  const {
    handleLogin,
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    role,
    roleLoading,
    profile,
    profileLoading,
  } = useAuth();
  const navigate = useNavigate();

  // Redirect authenticated users based on role
  useEffect(() => {
    if (!isAuthenticated || roleLoading || profileLoading) return;

    // If profile hasn't been set yet, go to register
    if (profile === null) {
      navigate({ to: "/register" });
      return;
    }

    if (role === UserRole.admin) {
      navigate({ to: "/admin" });
    } else {
      navigate({ to: "/student" });
    }
  }, [isAuthenticated, role, roleLoading, profile, profileLoading, navigate]);

  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner size="lg" label="Initializing..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-background" data-ocid="login.page">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary-foreground blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-primary-foreground blur-3xl" />
        </div>
        <div className="relative z-10 text-center max-w-md">
          <div className="h-16 w-16 rounded-2xl bg-primary-foreground/10 border border-primary-foreground/20 flex items-center justify-center mx-auto mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-primary-foreground"
              aria-hidden="true"
            >
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
          </div>
          <h1 className="font-display text-3xl font-bold text-primary-foreground mb-3">
            Internship &amp; Exam Hub
          </h1>
          <p className="text-primary-foreground/80 text-base leading-relaxed">
            A unified platform for managing internship placements and conducting
            online assessments for students and administrators.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { label: "Companies", value: "50+" },
              { label: "Internships", value: "200+" },
              { label: "Placements", value: "1,200+" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-xl p-3 text-center"
              >
                <p className="font-display text-xl font-bold text-primary-foreground">
                  {stat.value}
                </p>
                <p className="text-xs text-primary-foreground/70 mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — login form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-primary-foreground"
                aria-hidden="true"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>
            <span className="font-display font-bold text-xl text-foreground">
              Internship &amp; Exam Hub
            </span>
          </div>

          <div className="card-elevated p-8">
            <div className="mb-8">
              <h2 className="font-display text-2xl font-bold text-foreground">
                Sign in to continue
              </h2>
              <p className="text-muted-foreground text-sm mt-1.5">
                Use Internet Identity to authenticate securely.
              </p>
            </div>

            <Button
              onClick={handleLogin}
              disabled={isInitializing || isLoggingIn}
              className="w-full h-11 font-semibold text-base"
              data-ocid="login.primary_button"
            >
              {isLoggingIn ? (
                <>
                  <LoadingSpinner size="sm" className="mr-2" />
                  Connecting...
                </>
              ) : (
                <>
                  <svg
                    className="mr-2 h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 110-16 8 8 0 010 16zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                  </svg>
                  Continue with Internet Identity
                </>
              )}
            </Button>

            <div className="mt-6 pt-5 border-t border-border">
              <p className="text-center text-sm text-muted-foreground">
                New student?{" "}
                <Button
                  type="button"
                  variant="link"
                  className="p-0 h-auto text-sm text-primary font-medium"
                  onClick={handleLogin}
                  data-ocid="login.register_link"
                >
                  Create an account after login
                </Button>
              </p>
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground mt-6">
            Secured by{" "}
            <span className="font-medium text-foreground">
              Internet Identity
            </span>{" "}
            — your keys, your identity
          </p>
        </div>
      </div>
    </div>
  );
}
