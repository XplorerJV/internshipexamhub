import Common "common";

module {
  public type Exam = {
    id : Common.ExamId;
    title : Text;
    description : Text;
    durationMinutes : Nat;
    totalQuestions : Nat;
    isActive : Bool;
  };

  public type ExamInput = {
    title : Text;
    description : Text;
    durationMinutes : Nat;
    totalQuestions : Nat;
    isActive : Bool;
  };

  public type Question = {
    id : Common.QuestionId;
    examId : Common.ExamId;
    text : Text;
    optionA : Text;
    optionB : Text;
    optionC : Text;
    optionD : Text;
    correctOption : Nat; // 0=A, 1=B, 2=C, 3=D
  };

  public type QuestionInput = {
    examId : Common.ExamId;
    text : Text;
    optionA : Text;
    optionB : Text;
    optionC : Text;
    optionD : Text;
    correctOption : Nat;
  };

  public type Answer = {
    questionId : Common.QuestionId;
    selectedOption : Nat; // 0=A, 1=B, 2=C, 3=D
  };

  public type ExamResult = {
    examId : Common.ExamId;
    studentId : Common.UserId;
    score : Nat;
    totalQuestions : Nat;
    percentage : Float;
    passed : Bool;
    submittedAt : Common.Timestamp;
  };

  public type DashboardStats = {
    totalStudents : Nat;
    totalInternships : Nat;
    pendingApplications : Nat;
  };
};
