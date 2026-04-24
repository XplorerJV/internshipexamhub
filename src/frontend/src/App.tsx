import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Layout } from "./components/Layout";
import { LoadingSpinner } from "./components/LoadingSpinner";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

// ─── Lazy page imports ──────────────────────────────────────────────────────────
import { Suspense, lazy } from "react";

const StudentDashboard = lazy(() => import("./pages/student/DashboardPage"));
const StudentProfile = lazy(() => import("./pages/student/ProfilePage"));
const StudentInternships = lazy(
  () => import("./pages/student/InternshipsPage"),
);
const StudentApplications = lazy(
  () => import("./pages/student/ApplicationsPage"),
);
const StudentExams = lazy(() => import("./pages/student/ExamsPage"));
const StudentExamTaking = lazy(() => import("./pages/student/ExamTakingPage"));
const StudentExamResult = lazy(() => import("./pages/student/ExamResultPage"));
const StudentResults = lazy(() => import("./pages/student/ResultsPage"));

const AdminDashboard = lazy(() => import("./pages/admin/DashboardPage"));
const AdminCompanies = lazy(() => import("./pages/admin/CompaniesPage"));
const AdminInternships = lazy(() => import("./pages/admin/InternshipsPage"));
const AdminStudents = lazy(() => import("./pages/admin/StudentsPage"));
const AdminApplications = lazy(() => import("./pages/admin/ApplicationsPage"));
const AdminExams = lazy(() => import("./pages/admin/ExamsPage"));
const AdminReports = lazy(() => import("./pages/admin/ReportsPage"));

// ─── Page suspense wrapper ──────────────────────────────────────────────────────
function PageSuspense({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[60vh]">
          <LoadingSpinner size="lg" label="Loading page..." />
        </div>
      }
    >
      {children}
    </Suspense>
  );
}

// ─── Auth guard root ────────────────────────────────────────────────────────────
function RootLayout() {
  return <Outlet />;
}

function AuthenticatedLayout() {
  const { loginStatus } = useInternetIdentity();
  if (loginStatus === "initializing") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner size="lg" label="Initializing..." />
      </div>
    );
  }
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}

// ─── Routes ─────────────────────────────────────────────────────────────────────
const rootRoute = createRootRoute({ component: RootLayout });

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  component: RegisterPage,
});

const authenticatedRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "authenticated",
  beforeLoad: () => {
    // Auth guard handled in component (loginStatus may still be initializing)
  },
  component: AuthenticatedLayout,
});

// Student routes
const studentRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: "/student",
  component: () => (
    <PageSuspense>
      <StudentDashboard />
    </PageSuspense>
  ),
});

const studentProfileRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: "/student/profile",
  component: () => (
    <PageSuspense>
      <StudentProfile />
    </PageSuspense>
  ),
});

const studentInternshipsRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: "/student/internships",
  component: () => (
    <PageSuspense>
      <StudentInternships />
    </PageSuspense>
  ),
});

const studentApplicationsRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: "/student/applications",
  component: () => (
    <PageSuspense>
      <StudentApplications />
    </PageSuspense>
  ),
});

const studentExamsRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: "/student/exams",
  component: () => (
    <PageSuspense>
      <StudentExams />
    </PageSuspense>
  ),
});

const studentExamTakingRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: "/student/exams/$examId",
  component: () => (
    <PageSuspense>
      <StudentExamTaking />
    </PageSuspense>
  ),
});

const studentExamResultRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: "/student/exams/$examId/result",
  component: () => (
    <PageSuspense>
      <StudentExamResult />
    </PageSuspense>
  ),
});

const studentResultsRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: "/student/results",
  component: () => (
    <PageSuspense>
      <StudentResults />
    </PageSuspense>
  ),
});

// Admin routes
const adminRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: "/admin",
  component: () => (
    <PageSuspense>
      <AdminDashboard />
    </PageSuspense>
  ),
});

const adminCompaniesRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: "/admin/companies",
  component: () => (
    <PageSuspense>
      <AdminCompanies />
    </PageSuspense>
  ),
});

const adminInternshipsRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: "/admin/internships",
  component: () => (
    <PageSuspense>
      <AdminInternships />
    </PageSuspense>
  ),
});

const adminStudentsRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: "/admin/students",
  component: () => (
    <PageSuspense>
      <AdminStudents />
    </PageSuspense>
  ),
});

const adminApplicationsRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: "/admin/applications",
  component: () => (
    <PageSuspense>
      <AdminApplications />
    </PageSuspense>
  ),
});

const adminExamsRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: "/admin/exams",
  component: () => (
    <PageSuspense>
      <AdminExams />
    </PageSuspense>
  ),
});

const adminReportsRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: "/admin/reports",
  component: () => (
    <PageSuspense>
      <AdminReports />
    </PageSuspense>
  ),
});

// Index redirect
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/login" });
  },
  component: () => null,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  registerRoute,
  authenticatedRoute.addChildren([
    studentRoute,
    studentProfileRoute,
    studentInternshipsRoute,
    studentApplicationsRoute,
    studentExamsRoute,
    studentExamTakingRoute,
    studentExamResultRoute,
    studentResultsRoute,
    adminRoute,
    adminCompaniesRoute,
    adminInternshipsRoute,
    adminStudentsRoute,
    adminApplicationsRoute,
    adminExamsRoute,
    adminReportsRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
