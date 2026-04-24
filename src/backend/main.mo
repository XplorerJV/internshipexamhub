import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";

import ProfileMixin "mixins/profile-api";
import InternshipMixin "mixins/internship-api";
import ExamMixin "mixins/exam-api";

import ProfileTypes "types/profile";
import InternshipTypes "types/internship";
import ExamTypes "types/exam";
import Common "types/common";

actor {
  // --- Authorization ---
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // --- Profile state ---
  let profiles = Map.empty<Common.UserId, ProfileTypes.StudentProfile>();

  // --- Internship / Company / Application state ---
  let companies = Map.empty<Common.CompanyId, InternshipTypes.Company>();
  let internships = Map.empty<Common.InternshipId, InternshipTypes.Internship>();
  let applications = Map.empty<Common.ApplicationId, InternshipTypes.Application>();

  // --- Exam / Question / Result state ---
  let exams = Map.empty<Common.ExamId, ExamTypes.Exam>();
  let questions = Map.empty<Common.QuestionId, ExamTypes.Question>();
  let results = Map.empty<(Common.UserId, Common.ExamId), ExamTypes.ExamResult>();

  // --- Mixins ---
  include ProfileMixin(accessControlState, profiles);
  include InternshipMixin(accessControlState, profiles, companies, internships, applications);
  include ExamMixin(accessControlState, exams, questions, results, 1, 1);
};
