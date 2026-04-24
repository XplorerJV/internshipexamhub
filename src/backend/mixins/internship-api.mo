import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import InternshipLib "../lib/internship";
import Types "../types/internship";
import ProfileTypes "../types/profile";
import ExamTypes "../types/exam";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  profiles : Map.Map<Common.UserId, ProfileTypes.StudentProfile>,
  companies : Map.Map<Common.CompanyId, Types.Company>,
  internships : Map.Map<Common.InternshipId, Types.Internship>,
  applications : Map.Map<Common.ApplicationId, Types.Application>,
) {
  var nextCompanyId : Nat = 1;
  var nextInternshipId : Nat = 1;
  var nextApplicationId : Nat = 1;

  // --- Company CRUD (Admin only) ---
  public shared ({ caller }) func createCompany(input : Types.CompanyInput) : async Common.CompanyId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    let id = InternshipLib.createCompany(companies, nextCompanyId, input);
    nextCompanyId += 1;
    id;
  };

  public query func getCompany(id : Common.CompanyId) : async ?Types.Company {
    InternshipLib.getCompany(companies, id);
  };

  public query func listCompanies() : async [Types.Company] {
    InternshipLib.listCompanies(companies);
  };

  public shared ({ caller }) func updateCompany(id : Common.CompanyId, input : Types.CompanyInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    InternshipLib.updateCompany(companies, id, input);
  };

  public shared ({ caller }) func deleteCompany(id : Common.CompanyId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    InternshipLib.deleteCompany(companies, id);
  };

  // --- Internship CRUD (Admin only) ---
  public shared ({ caller }) func createInternship(input : Types.InternshipInput) : async Common.InternshipId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    let id = InternshipLib.createInternship(internships, nextInternshipId, input);
    nextInternshipId += 1;
    id;
  };

  public query func getInternship(id : Common.InternshipId) : async ?Types.Internship {
    InternshipLib.getInternship(internships, id);
  };

  public query func listInternships() : async [Types.Internship] {
    InternshipLib.listInternships(internships);
  };

  /// List internships a student with the given CGPA is eligible for
  public query func listEligibleInternships(cgpa : Float) : async [Types.Internship] {
    InternshipLib.listInternshipsByCGPA(internships, cgpa);
  };

  public shared ({ caller }) func updateInternship(id : Common.InternshipId, input : Types.InternshipInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    InternshipLib.updateInternship(internships, id, input);
  };

  public shared ({ caller }) func deleteInternship(id : Common.InternshipId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    InternshipLib.deleteInternship(internships, id);
  };

  // --- Application ---
  /// Student: apply for an internship
  public shared ({ caller }) func applyForInternship(internshipId : Common.InternshipId) : async { #ok : Common.ApplicationId; #duplicate; #notFound } {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to apply");
    };
    let result = InternshipLib.applyForInternship(applications, internships, nextApplicationId, caller, internshipId);
    switch (result) {
      case (#ok(_)) { nextApplicationId += 1 };
      case (_) {};
    };
    result;
  };

  /// Student: view own applications
  public query ({ caller }) func listMyApplications() : async [Types.Application] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    InternshipLib.listApplicationsByStudent(applications, caller);
  };

  /// Admin: view all applications for an internship
  public query ({ caller }) func listApplicationsByInternship(internshipId : Common.InternshipId) : async [Types.Application] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    InternshipLib.listApplicationsByInternship(applications, internshipId);
  };

  /// Admin: update application status (Shortlist/Select/Reject)
  public shared ({ caller }) func updateApplicationStatus(applicationId : Common.ApplicationId, status : Types.ApplicationStatus) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    InternshipLib.updateApplicationStatus(applications, applicationId, status);
  };

  /// Admin: count pending applications
  public query ({ caller }) func countPendingApplications() : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    InternshipLib.countPendingApplications(applications);
  };

  /// Admin: get dashboard stats — fully server-computed
  public query ({ caller }) func getDashboardStats() : async ExamTypes.DashboardStats {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    {
      totalStudents = profiles.size();
      totalInternships = internships.size();
      pendingApplications = InternshipLib.countPendingApplications(applications);
    };
  };
};
