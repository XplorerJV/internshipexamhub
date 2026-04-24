import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface InternshipInput {
    title: string;
    description: string;
    slots: bigint;
    requiredCGPA: number;
    stipend: bigint;
    companyId: CompanyId;
}
export interface Application {
    id: ApplicationId;
    status: ApplicationStatus;
    appliedAt: Timestamp;
    studentId: UserId;
    internshipId: InternshipId;
}
export type InternshipId = bigint;
export interface QuestionPublic {
    id: QuestionId;
    text: string;
    examId: ExamId;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
}
export type QuestionId = bigint;
export interface DashboardStats {
    totalStudents: bigint;
    totalInternships: bigint;
    pendingApplications: bigint;
}
export interface Company {
    id: CompanyId;
    name: string;
    description: string;
    location: string;
}
export type ExamId = bigint;
export type UserId = Principal;
export interface StudentProfile {
    cgpa: number;
    userId: UserId;
    name: string;
    email: string;
    registrationDate: Timestamp;
}
export interface StudentProfileInput {
    cgpa: number;
    name: string;
    email: string;
}
export type CompanyId = bigint;
export interface Exam {
    id: ExamId;
    title: string;
    description: string;
    isActive: boolean;
    totalQuestions: bigint;
    durationMinutes: bigint;
}
export interface Internship {
    id: InternshipId;
    title: string;
    description: string;
    slots: bigint;
    requiredCGPA: number;
    stipend: bigint;
    companyId: CompanyId;
}
export interface QuestionInput {
    correctOption: bigint;
    text: string;
    examId: ExamId;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
}
export interface ExamResult {
    studentId: UserId;
    submittedAt: Timestamp;
    score: bigint;
    totalQuestions: bigint;
    examId: ExamId;
    percentage: number;
    passed: boolean;
}
export interface Question {
    id: QuestionId;
    correctOption: bigint;
    text: string;
    examId: ExamId;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
}
export interface ExamInput {
    title: string;
    description: string;
    isActive: boolean;
    totalQuestions: bigint;
    durationMinutes: bigint;
}
export interface CompanyInput {
    name: string;
    description: string;
    location: string;
}
export type ApplicationId = bigint;
export interface Answer {
    questionId: QuestionId;
    selectedOption: bigint;
}
export enum ApplicationStatus {
    Rejected = "Rejected",
    Selected = "Selected",
    Shortlisted = "Shortlisted",
    Pending = "Pending"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addQuestion(input: QuestionInput): Promise<QuestionId>;
    applyForInternship(internshipId: InternshipId): Promise<{
        __kind__: "ok";
        ok: ApplicationId;
    } | {
        __kind__: "notFound";
        notFound: null;
    } | {
        __kind__: "duplicate";
        duplicate: null;
    }>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    countPendingApplications(): Promise<bigint>;
    createCompany(input: CompanyInput): Promise<CompanyId>;
    createExam(input: ExamInput): Promise<ExamId>;
    createInternship(input: InternshipInput): Promise<InternshipId>;
    deleteCompany(id: CompanyId): Promise<boolean>;
    deleteInternship(id: InternshipId): Promise<boolean>;
    deleteQuestion(id: QuestionId): Promise<boolean>;
    getCallerUserProfile(): Promise<StudentProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCompany(id: CompanyId): Promise<Company | null>;
    getDashboardStats(): Promise<DashboardStats>;
    getExam(id: ExamId): Promise<Exam | null>;
    getExamDetails(id: ExamId): Promise<Exam | null>;
    getExamQuestions(examId: ExamId): Promise<Array<QuestionPublic>>;
    getInternship(id: InternshipId): Promise<Internship | null>;
    getMyExamResult(examId: ExamId): Promise<ExamResult | null>;
    getResultsByExam(examId: ExamId): Promise<Array<ExamResult>>;
    getUserProfile(userId: UserId): Promise<StudentProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    listAllResults(): Promise<Array<ExamResult>>;
    listApplicationsByInternship(internshipId: InternshipId): Promise<Array<Application>>;
    listCompanies(): Promise<Array<Company>>;
    listEligibleInternships(cgpa: number): Promise<Array<Internship>>;
    listExamQuestions(examId: ExamId): Promise<Array<Question>>;
    listExams(): Promise<Array<Exam>>;
    listInternships(): Promise<Array<Internship>>;
    listMyApplications(): Promise<Array<Application>>;
    listMyExamResults(): Promise<Array<ExamResult>>;
    listStudentProfiles(): Promise<Array<StudentProfile>>;
    saveCallerUserProfile(input: StudentProfileInput): Promise<void>;
    submitExam(examId: ExamId, answers: Array<Answer>): Promise<ExamResult>;
    updateApplicationStatus(applicationId: ApplicationId, status: ApplicationStatus): Promise<boolean>;
    updateCompany(id: CompanyId, input: CompanyInput): Promise<boolean>;
    updateExam(id: ExamId, input: ExamInput): Promise<boolean>;
    updateInternship(id: InternshipId, input: InternshipInput): Promise<boolean>;
    updateQuestion(id: QuestionId, input: QuestionInput): Promise<boolean>;
}
