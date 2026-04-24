import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ExamLib "../lib/exam";
import Types "../types/exam";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  exams : Map.Map<Common.ExamId, Types.Exam>,
  questions : Map.Map<Common.QuestionId, Types.Question>,
  results : Map.Map<(Common.UserId, Common.ExamId), Types.ExamResult>,
  initNextExamId : Nat,
  initNextQuestionId : Nat,
) {
  var nextExamId : Nat = initNextExamId;
  var nextQuestionId : Nat = initNextQuestionId;

  // --- Exam management (Admin) ---
  public shared ({ caller }) func createExam(input : Types.ExamInput) : async Common.ExamId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create exams");
    };
    let id = ExamLib.createExam(exams, nextExamId, input);
    nextExamId += 1;
    id;
  };

  public query func getExam(id : Common.ExamId) : async ?Types.Exam {
    ExamLib.getExam(exams, id);
  };

  public query func listExams() : async [Types.Exam] {
    ExamLib.listExams(exams);
  };

  public shared ({ caller }) func updateExam(id : Common.ExamId, input : Types.ExamInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update exams");
    };
    ExamLib.updateExam(exams, id, input);
  };

  // --- Question management (Admin) ---
  public shared ({ caller }) func addQuestion(input : Types.QuestionInput) : async Common.QuestionId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add questions");
    };
    let id = ExamLib.addQuestion(questions, nextQuestionId, input);
    nextQuestionId += 1;
    id;
  };

  /// Admin: list questions WITH correct answers
  public query ({ caller }) func listExamQuestions(examId : Common.ExamId) : async [Types.Question] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view correct answers");
    };
    ExamLib.listQuestionsByExam(questions, examId);
  };

  /// Student: list questions WITHOUT correct answers
  public query func getExamQuestions(examId : Common.ExamId) : async [ExamLib.QuestionPublic] {
    ExamLib.listQuestionsPublicByExam(questions, examId);
  };

  public shared ({ caller }) func updateQuestion(id : Common.QuestionId, input : Types.QuestionInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update questions");
    };
    ExamLib.updateQuestion(questions, id, input);
  };

  public shared ({ caller }) func deleteQuestion(id : Common.QuestionId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete questions");
    };
    ExamLib.deleteQuestion(questions, id);
  };

  // --- Exam session (Student) ---

  /// Student: get exam details (no correct answers leaked)
  public query func getExamDetails(id : Common.ExamId) : async ?Types.Exam {
    ExamLib.getExam(exams, id);
  };

  /// Submit all answers and receive computed result
  public shared ({ caller }) func submitExam(examId : Common.ExamId, answers : [Types.Answer]) : async Types.ExamResult {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to submit exam");
    };
    ExamLib.submitExam(results, questions, caller, examId, answers);
  };

  /// Student: view own result for a specific exam
  public query ({ caller }) func getMyExamResult(examId : Common.ExamId) : async ?Types.ExamResult {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view results");
    };
    ExamLib.getResult(results, caller, examId);
  };

  /// Student: list all past results
  public query ({ caller }) func listMyExamResults() : async [Types.ExamResult] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view results");
    };
    ExamLib.listResultsByStudent(results, caller);
  };

  // --- Reporting (Admin) ---

  /// Admin: list all results across all students
  public query ({ caller }) func listAllResults() : async [Types.ExamResult] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all results");
    };
    ExamLib.listAllResults(results);
  };

  /// Admin: list all results for a specific exam
  public query ({ caller }) func getResultsByExam(examId : Common.ExamId) : async [Types.ExamResult] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view exam results");
    };
    ExamLib.listResultsByExam(results, examId);
  };

};
