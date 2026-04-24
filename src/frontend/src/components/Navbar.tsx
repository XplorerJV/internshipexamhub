import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LogOut, Menu, User } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { UserRole } from "../types";

interface NavbarProps {
  onMenuToggle: () => void;
  isSidebarOpen: boolean;
}

export function Navbar({ onMenuToggle }: NavbarProps) {
  const { profile, role, handleLogout, isAuthenticated } = useAuth();

  const roleLabel =
    role === UserRole.admin
      ? "Admin"
      : role === UserRole.user
        ? "Student"
        : null;

  const roleVariant = role === UserRole.admin ? "default" : "secondary";

  return (
    <header
      className="h-16 bg-card border-b border-border flex items-center justify-between px-4 md:px-6 flex-shrink-0 shadow-sm z-30"
      data-ocid="navbar"
    >
      {/* Left: hamburger + logo */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuToggle}
          aria-label="Toggle navigation"
          className="lg:hidden"
          data-ocid="navbar.menu_toggle"
        >
          <Menu className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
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
          <span className="font-display font-semibold text-foreground text-base hidden sm:block leading-tight">
            Internship &amp; Exam Hub
          </span>
        </div>
      </div>

      {/* Right: user info + logout */}
      {isAuthenticated && (
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm">
            <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center">
              <User className="h-4 w-4 text-secondary-foreground" />
            </div>
            <div className="hidden sm:block">
              <p className="font-medium text-foreground text-sm leading-tight truncate max-w-[140px]">
                {profile?.name ?? "Welcome"}
              </p>
              {profile?.email && (
                <p className="text-xs text-muted-foreground truncate max-w-[140px]">
                  {profile.email}
                </p>
              )}
            </div>
            {roleLabel && (
              <Badge
                variant={roleVariant}
                className="hidden sm:inline-flex text-xs"
                data-ocid="navbar.role_badge"
              >
                {roleLabel}
              </Badge>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="text-muted-foreground hover:text-destructive gap-1.5"
            data-ocid="navbar.logout_button"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      )}
    </header>
  );
}
