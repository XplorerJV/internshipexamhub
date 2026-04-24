// Re-export all types from backend.ts for convenience
export type {
  Timestamp,
  UserId,
  CompanyId,
  InternshipId,
  ApplicationId,
  ExamId,
  QuestionId,
  StudentProfile,
  StudentProfileInput,
  Company,
  CompanyInput,
  Internship,
  InternshipInput,
  Application,
  Exam,
  ExamInput,
  ExamResult,
  Question,
  QuestionInput,
  Answer,
  DashboardStats,
} from "../backend";

export { ApplicationStatus, UserRole } from "../backend";

// UI-specific types
export interface ToastMessage {
  id: string;
  type: "success" | "error" | "warning" | "info";
  title: string;
  description?: string;
}

export interface NavItem {
  label: string;
  path: string;
  icon: string;
}

export interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "default" | "destructive";
  onConfirm: () => void;
  onCancel: () => void;
}
