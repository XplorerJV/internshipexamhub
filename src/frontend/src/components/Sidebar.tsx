import { Link, useRouterState } from "@tanstack/react-router";
import {
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Users,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { UserRole } from "../types";

interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
  ocid: string;
}

const studentNav: NavItem[] = [
  {
    label: "Dashboard",
    path: "/student",
    icon: LayoutDashboard,
    ocid: "sidebar.student.dashboard",
  },
  {
    label: "Internships",
    path: "/student/internships",
    icon: Briefcase,
    ocid: "sidebar.student.internships",
  },
  {
    label: "My Applications",
    path: "/student/applications",
    icon: FileText,
    ocid: "sidebar.student.applications",
  },
  {
    label: "Exams",
    path: "/student/exams",
    icon: BookOpen,
    ocid: "sidebar.student.exams",
  },
  {
    label: "My Results",
    path: "/student/results",
    icon: Award,
    ocid: "sidebar.student.results",
  },
];

const adminNav: NavItem[] = [
  {
    label: "Dashboard",
    path: "/admin",
    icon: LayoutDashboard,
    ocid: "sidebar.admin.dashboard",
  },
  {
    label: "Companies",
    path: "/admin/companies",
    icon: Building2,
    ocid: "sidebar.admin.companies",
  },
  {
    label: "Internships",
    path: "/admin/internships",
    icon: Briefcase,
    ocid: "sidebar.admin.internships",
  },
  {
    label: "Students",
    path: "/admin/students",
    icon: Users,
    ocid: "sidebar.admin.students",
  },
  {
    label: "Applications",
    path: "/admin/applications",
    icon: ClipboardList,
    ocid: "sidebar.admin.applications",
  },
  {
    label: "Exams",
    path: "/admin/exams",
    icon: BookOpen,
    ocid: "sidebar.admin.exams",
  },
  {
    label: "Reports",
    path: "/admin/reports",
    icon: BarChart3,
    ocid: "sidebar.admin.reports",
  },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { role } = useAuth();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const navItems = role === UserRole.admin ? adminNav : studentNav;
  const roleLabel = role === UserRole.admin ? "Admin Portal" : "Student Portal";

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-foreground/20 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          onKeyUp={(e) => e.key === "Enter" && onClose()}
          role="presentation"
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed top-16 left-0 z-30 h-[calc(100vh-4rem)] w-64 bg-sidebar border-r border-sidebar-border
          flex flex-col transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:top-0 lg:h-full
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        data-ocid="sidebar"
        aria-label="Navigation"
      >
        {/* Portal label */}
        <div className="px-4 py-4 border-b border-sidebar-border">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            {roleLabel}
          </p>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-3 px-2">
          <ul className="space-y-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.path === "/student" || item.path === "/admin"
                  ? currentPath === item.path
                  : currentPath.startsWith(item.path);

              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={onClose}
                    data-ocid={item.ocid}
                    className={`
                      flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth
                      ${
                        isActive
                          ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      }
                    `}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <Icon className="h-4 w-4 flex-shrink-0" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-sidebar-border">
          <p className="text-xs text-muted-foreground text-center">
            Internsip &amp; Exam Hub design and developed by Rohit Verma
          </p>
        </div>
      </aside>
    </>
  );
}
