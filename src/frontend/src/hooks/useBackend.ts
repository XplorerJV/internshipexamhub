import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  Answer,
  Application,
  ApplicationId,
  ApplicationStatus,
  Company,
  CompanyId,
  CompanyInput,
  DashboardStats,
  Exam,
  ExamId,
  ExamInput,
  ExamResult,
  Internship,
  InternshipId,
  InternshipInput,
  Question,
  QuestionId,
  QuestionInput,
  StudentProfile,
  StudentProfileInput,
} from "../types";

// ─── Profile ───────────────────────────────────────────────────────────────────

export function useSaveProfile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: StudentProfileInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.saveCallerUserProfile(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}

export function useGetUserProfile(userId: string | undefined) {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  return useQuery<StudentProfile | null>({
    queryKey: ["userProfile", userId],
    queryFn: async () => {
      if (!actor || !userId) return null;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return actor.getUserProfile(userId as any);
    },
    enabled: !!actor && !actorFetching && !!userId,
  });
}

// ─── Students ──────────────────────────────────────────────────────────────────

export function useListStudents() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  return useQuery<StudentProfile[]>({
    queryKey: ["students"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listStudentProfiles();
    },
    enabled: !!actor && !actorFetching,
  });
}

// ─── Companies ─────────────────────────────────────────────────────────────────

export function useListCompanies() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  return useQuery<Company[]>({
    queryKey: ["companies"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCompanies();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetCompany(id: CompanyId | undefined) {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  return useQuery<Company | null>({
    queryKey: ["company", id?.toString()],
    queryFn: async () => {
      if (!actor || id === undefined) return null;
      return actor.getCompany(id);
    },
    enabled: !!actor && !actorFetching && id !== undefined,
  });
}

export function useCreateCompany() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CompanyInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createCompany(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["companies"] }),
  });
}

export function useUpdateCompany() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: CompanyId; input: CompanyInput }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateCompany(id, input);
    },
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ["companies"] });
      qc.invalidateQueries({ queryKey: ["company", id.toString()] });
    },
  });
}

export function useDeleteCompany() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: CompanyId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteCompany(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["companies"] }),
  });
}

// ─── Internships ───────────────────────────────────────────────────────────────

export function useListInternships() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  return useQuery<Internship[]>({
    queryKey: ["internships"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listInternships();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useListEligibleInternships(cgpa: number | undefined) {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  return useQuery<Internship[]>({
    queryKey: ["eligibleInternships", cgpa],
    queryFn: async () => {
      if (!actor || cgpa === undefined) return [];
      return actor.listEligibleInternships(cgpa);
    },
    enabled: !!actor && !actorFetching && cgpa !== undefined,
  });
}

export function useGetInternship(id: InternshipId | undefined) {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  return useQuery<Internship | null>({
    queryKey: ["internship", id?.toString()],
    queryFn: async () => {
      if (!actor || id === undefined) return null;
      return actor.getInternship(id);
    },
    enabled: !!actor && !actorFetching && id !== undefined,
  });
}

export function useCreateInternship() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: InternshipInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createInternship(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["internships"] }),
  });
}

export function useUpdateInternship() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      input,
    }: { id: InternshipId; input: InternshipInput }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateInternship(id, input);
    },
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ["internships"] });
      qc.invalidateQueries({ queryKey: ["internship", id.toString()] });
    },
  });
}

export function useDeleteInternship() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: InternshipId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteInternship(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["internships"] }),
  });
}

// ─── Applications ──────────────────────────────────────────────────────────────

export function useListMyApplications() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  return useQuery<Application[]>({
    queryKey: ["myApplications"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyApplications();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useListApplicationsByInternship(id: InternshipId | undefined) {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  return useQuery<Application[]>({
    queryKey: ["applicationsByInternship", id?.toString()],
    queryFn: async () => {
      if (!actor || id === undefined) return [];
      return actor.listApplicationsByInternship(id);
    },
    enabled: !!actor && !actorFetching && id !== undefined,
  });
}

export function useApplyForInternship() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (internshipId: InternshipId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.applyForInternship(internshipId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myApplications"] });
    },
  });
}

export function useUpdateApplicationStatus() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: ApplicationId;
      status: ApplicationStatus;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateApplicationStatus(id, status);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["applicationsByInternship"] });
    },
  });
}

// ─── Exams ─────────────────────────────────────────────────────────────────────

export function useListExams() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  return useQuery<Exam[]>({
    queryKey: ["exams"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listExams();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetExam(id: ExamId | undefined) {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  return useQuery<Exam | null>({
    queryKey: ["exam", id?.toString()],
    queryFn: async () => {
      if (!actor || id === undefined) return null;
      return actor.getExam(id);
    },
    enabled: !!actor && !actorFetching && id !== undefined,
  });
}

export function useListExamQuestions(examId: ExamId | undefined) {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  return useQuery<Question[]>({
    queryKey: ["examQuestions", examId?.toString()],
    queryFn: async () => {
      if (!actor || examId === undefined) return [];
      return actor.listExamQuestions(examId);
    },
    enabled: !!actor && !actorFetching && examId !== undefined,
  });
}

export function useCreateExam() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: ExamInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createExam(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["exams"] }),
  });
}

export function useUpdateExam() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: ExamId; input: ExamInput }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateExam(id, input);
    },
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ["exams"] });
      qc.invalidateQueries({ queryKey: ["exam", id.toString()] });
    },
  });
}

export function useAddQuestion() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: QuestionInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addQuestion(input);
    },
    onSuccess: (_, input) => {
      qc.invalidateQueries({
        queryKey: ["examQuestions", input.examId.toString()],
      });
    },
  });
}

export function useUpdateQuestion() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: QuestionId; input: QuestionInput }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateQuestion(id, input);
    },
    onSuccess: (_, { input }) => {
      qc.invalidateQueries({
        queryKey: ["examQuestions", input.examId.toString()],
      });
    },
  });
}

export function useDeleteQuestion() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      examId: _examId,
    }: { id: QuestionId; examId: ExamId }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteQuestion(id);
    },
    onSuccess: (_, { examId }) => {
      qc.invalidateQueries({
        queryKey: ["examQuestions", examId.toString()],
      });
    },
  });
}

export function useSubmitExam() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      examId,
      answers,
    }: {
      examId: ExamId;
      answers: Answer[];
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitExam(examId, answers);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myExamResults"] });
    },
  });
}

// ─── Exam Results ──────────────────────────────────────────────────────────────

export function useListMyExamResults() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  return useQuery<ExamResult[]>({
    queryKey: ["myExamResults"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyExamResults();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetMyExamResult(examId: ExamId | undefined) {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  return useQuery<ExamResult | null>({
    queryKey: ["myExamResult", examId?.toString()],
    queryFn: async () => {
      if (!actor || examId === undefined) return null;
      return actor.getMyExamResult(examId);
    },
    enabled: !!actor && !actorFetching && examId !== undefined,
  });
}

// ─── All Results (admin) ────────────────────────────────────────────────────────

export function useListAllResults() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  return useQuery<ExamResult[]>({
    queryKey: ["allResults"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllResults();
    },
    enabled: !!actor && !actorFetching,
  });
}

// ─── Dashboard ─────────────────────────────────────────────────────────────────

export function useDashboardStats() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  return useQuery<DashboardStats>({
    queryKey: ["dashboardStats"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getDashboardStats();
    },
    enabled: !!actor && !actorFetching,
  });
}
