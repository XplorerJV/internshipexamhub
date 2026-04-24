import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import Types "../types/exam";

module {

  // --- Compare for composite (UserId, ExamId) key ---
  public func compareResultKey(a : (Common.UserId, Common.ExamId), b : (Common.UserId, Common.ExamId)) : { #less; #equal; #greater } {
    let pc = Principal.compare(a.0, b.0);
    switch pc {
      case (#equal) { Nat.compare(a.1, b.1) };
      case other { other };
    };
  };

  // --- Exam ---
  public func createExam(
    exams : Map.Map<Common.ExamId, Types.Exam>,
    nextId : Nat,
    input : Types.ExamInput,
  ) : Common.ExamId {
    let id = nextId;
    let exam : Types.Exam = {
      id;
      title = input.title;
      description = input.description;
      durationMinutes = input.durationMinutes;
      totalQuestions = input.totalQuestions;
      isActive = input.isActive;
    };
    exams.add(id, exam);
    id;
  };

  public func getExam(
    exams : Map.Map<Common.ExamId, Types.Exam>,
    id : Common.ExamId,
  ) : ?Types.Exam {
    exams.get(id);
  };

  public func listExams(
    exams : Map.Map<Common.ExamId, Types.Exam>,
  ) : [Types.Exam] {
    exams.values().toArray();
  };

  public func updateExam(
    exams : Map.Map<Common.ExamId, Types.Exam>,
    id : Common.ExamId,
    input : Types.ExamInput,
  ) : Bool {
    switch (exams.get(id)) {
      case null { false };
      case (?existing) {
        let updated : Types.Exam = {
          existing with
          title = input.title;
          description = input.description;
          durationMinutes = input.durationMinutes;
          totalQuestions = input.totalQuestions;
          isActive = input.isActive;
        };
        exams.add(id, updated);
        true;
      };
    };
  };

  // --- Question ---
  public func addQuestion(
    questions : Map.Map<Common.QuestionId, Types.Question>,
    nextId : Nat,
    input : Types.QuestionInput,
  ) : Common.QuestionId {
    let id = nextId;
    let question : Types.Question = {
      id;
      examId = input.examId;
      text = input.text;
      optionA = input.optionA;
      optionB = input.optionB;
      optionC = input.optionC;
      optionD = input.optionD;
      correctOption = input.correctOption;
    };
    questions.add(id, question);
    id;
  };

  public func getQuestion(
    questions : Map.Map<Common.QuestionId, Types.Question>,
    id : Common.QuestionId,
  ) : ?Types.Question {
    questions.get(id);
  };

  public func listQuestionsByExam(
    questions : Map.Map<Common.QuestionId, Types.Question>,
    examId : Common.ExamId,
  ) : [Types.Question] {
    questions.values().filter(func(q) { q.examId == examId }).toArray(
      
    );
  };

  public func updateQuestion(
    questions : Map.Map<Common.QuestionId, Types.Question>,
    id : Common.QuestionId,
    input : Types.QuestionInput,
  ) : Bool {
    switch (questions.get(id)) {
      case null { false };
      case (?existing) {
        let updated : Types.Question = {
          existing with
          examId = input.examId;
          text = input.text;
          optionA = input.optionA;
          optionB = input.optionB;
          optionC = input.optionC;
          optionD = input.optionD;
          correctOption = input.correctOption;
        };
        questions.add(id, updated);
        true;
      };
    };
  };

  public func deleteQuestion(
    questions : Map.Map<Common.QuestionId, Types.Question>,
    id : Common.QuestionId,
  ) : Bool {
    switch (questions.get(id)) {
      case null { false };
      case (?_) {
        questions.remove(id);
        true;
      };
    };
  };

  // --- Public (student-facing) question view: strips correctOption ---
  public type QuestionPublic = {
    id : Common.QuestionId;
    examId : Common.ExamId;
    text : Text;
    optionA : Text;
    optionB : Text;
    optionC : Text;
    optionD : Text;
  };

  public func toPublicQuestion(q : Types.Question) : QuestionPublic {
    {
      id = q.id;
      examId = q.examId;
      text = q.text;
      optionA = q.optionA;
      optionB = q.optionB;
      optionC = q.optionC;
      optionD = q.optionD;
    };
  };

  public func listQuestionsPublicByExam(
    questions : Map.Map<Common.QuestionId, Types.Question>,
    examId : Common.ExamId,
  ) : [QuestionPublic] {
    questions.values()
      .filter(func(q) { q.examId == examId })
      .map(toPublicQuestion)
      .toArray();
  };

  // --- Answer / Result ---
  public func submitExam(
    results : Map.Map<(Common.UserId, Common.ExamId), Types.ExamResult>,
    questions : Map.Map<Common.QuestionId, Types.Question>,
    studentId : Common.UserId,
    examId : Common.ExamId,
    answers : [Types.Answer],
  ) : Types.ExamResult {
    // Prevent duplicate submission
    switch (results.get(compareResultKey, (studentId, examId))) {
      case (?_existing) { Runtime.trap("Exam already submitted") };
      case null {};
    };

    let examQuestions = listQuestionsByExam(questions, examId);
    let total = examQuestions.size();

    // Count correct answers
    var correct : Nat = 0;
    for (q in examQuestions.values()) {
      let matched = answers.find(func(a : Types.Answer) : Bool { a.questionId == q.id });
      switch (matched) {
        case (?ans) {
          if (ans.selectedOption == q.correctOption) {
            correct += 1;
          };
        };
        case null {};
      };
    };

    let percentage : Float = if (total == 0) { 0.0 } else {
      (correct.toFloat() / total.toFloat()) * 100.0
    };
    let passed = percentage >= 50.0;

    let result : Types.ExamResult = {
      examId;
      studentId;
      score = correct;
      totalQuestions = total;
      percentage;
      passed;
      submittedAt = Time.now();
    };
    results.add(compareResultKey, (studentId, examId), result);
    result;
  };

  public func getResult(
    results : Map.Map<(Common.UserId, Common.ExamId), Types.ExamResult>,
    studentId : Common.UserId,
    examId : Common.ExamId,
  ) : ?Types.ExamResult {
    results.get(compareResultKey, (studentId, examId));
  };

  public func listResultsByStudent(
    results : Map.Map<(Common.UserId, Common.ExamId), Types.ExamResult>,
    studentId : Common.UserId,
  ) : [Types.ExamResult] {
    results.values().filter(func(r) { r.studentId == studentId }).toArray(
      
    );
  };

  public func listAllResults(
    results : Map.Map<(Common.UserId, Common.ExamId), Types.ExamResult>,
  ) : [Types.ExamResult] {
    results.values().toArray();
  };

  public func listResultsByExam(
    results : Map.Map<(Common.UserId, Common.ExamId), Types.ExamResult>,
    examId : Common.ExamId,
  ) : [Types.ExamResult] {
    results.values().filter(func(r) { r.examId == examId }).toArray(
      
    );
  };
};
