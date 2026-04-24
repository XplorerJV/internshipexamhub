import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Common "../types/common";
import Types "../types/internship";

module {
  // --- Company ---
  public func createCompany(
    companies : Map.Map<Common.CompanyId, Types.Company>,
    nextId : Nat,
    input : Types.CompanyInput,
  ) : Common.CompanyId {
    let id = nextId;
    let company : Types.Company = {
      id = id;
      name = input.name;
      description = input.description;
      location = input.location;
    };
    companies.add(id, company);
    id;
  };

  public func getCompany(
    companies : Map.Map<Common.CompanyId, Types.Company>,
    id : Common.CompanyId,
  ) : ?Types.Company {
    companies.get(id);
  };

  public func listCompanies(
    companies : Map.Map<Common.CompanyId, Types.Company>,
  ) : [Types.Company] {
    companies.values().toArray();
  };

  public func updateCompany(
    companies : Map.Map<Common.CompanyId, Types.Company>,
    id : Common.CompanyId,
    input : Types.CompanyInput,
  ) : Bool {
    switch (companies.get(id)) {
      case null { false };
      case (?existing) {
        companies.add(id, { existing with name = input.name; description = input.description; location = input.location });
        true;
      };
    };
  };

  public func deleteCompany(
    companies : Map.Map<Common.CompanyId, Types.Company>,
    id : Common.CompanyId,
  ) : Bool {
    switch (companies.get(id)) {
      case null { false };
      case (?_) {
        companies.remove(id);
        true;
      };
    };
  };

  // --- Internship ---
  public func createInternship(
    internships : Map.Map<Common.InternshipId, Types.Internship>,
    nextId : Nat,
    input : Types.InternshipInput,
  ) : Common.InternshipId {
    let id = nextId;
    let internship : Types.Internship = {
      id = id;
      companyId = input.companyId;
      title = input.title;
      description = input.description;
      requiredCGPA = input.requiredCGPA;
      stipend = input.stipend;
      slots = input.slots;
    };
    internships.add(id, internship);
    id;
  };

  public func getInternship(
    internships : Map.Map<Common.InternshipId, Types.Internship>,
    id : Common.InternshipId,
  ) : ?Types.Internship {
    internships.get(id);
  };

  public func listInternships(
    internships : Map.Map<Common.InternshipId, Types.Internship>,
  ) : [Types.Internship] {
    internships.values().toArray();
  };

  public func listInternshipsByCGPA(
    internships : Map.Map<Common.InternshipId, Types.Internship>,
    cgpa : Float,
  ) : [Types.Internship] {
    internships.values().filter(func(i : Types.Internship) : Bool {
        i.requiredCGPA <= cgpa;
      }).toArray();
  };

  public func updateInternship(
    internships : Map.Map<Common.InternshipId, Types.Internship>,
    id : Common.InternshipId,
    input : Types.InternshipInput,
  ) : Bool {
    switch (internships.get(id)) {
      case null { false };
      case (?existing) {
        internships.add(id, {
          existing with
          companyId = input.companyId;
          title = input.title;
          description = input.description;
          requiredCGPA = input.requiredCGPA;
          stipend = input.stipend;
          slots = input.slots;
        });
        true;
      };
    };
  };

  public func deleteInternship(
    internships : Map.Map<Common.InternshipId, Types.Internship>,
    id : Common.InternshipId,
  ) : Bool {
    switch (internships.get(id)) {
      case null { false };
      case (?_) {
        internships.remove(id);
        true;
      };
    };
  };

  // --- Application ---
  public func applyForInternship(
    applications : Map.Map<Common.ApplicationId, Types.Application>,
    internships : Map.Map<Common.InternshipId, Types.Internship>,
    nextId : Nat,
    studentId : Common.UserId,
    internshipId : Common.InternshipId,
  ) : { #ok : Common.ApplicationId; #duplicate; #notFound } {
    // Check internship exists
    switch (internships.get(internshipId)) {
      case null { return #notFound };
      case (?_) {};
    };
    // Check for duplicate application
    let existing = applications.values().find(
      func(app : Types.Application) : Bool {
        Principal.equal(app.studentId, studentId) and app.internshipId == internshipId;
      }
    );
    switch (existing) {
      case (?_) { return #duplicate };
      case null {};
    };
    let id = nextId;
    let application : Types.Application = {
      id = id;
      studentId = studentId;
      internshipId = internshipId;
      status = #Pending;
      appliedAt = Time.now();
    };
    applications.add(id, application);
    #ok(id);
  };

  public func listApplicationsByStudent(
    applications : Map.Map<Common.ApplicationId, Types.Application>,
    studentId : Common.UserId,
  ) : [Types.Application] {
    applications.values().filter(func(app : Types.Application) : Bool {
        Principal.equal(app.studentId, studentId);
      }).toArray();
  };

  public func listApplicationsByInternship(
    applications : Map.Map<Common.ApplicationId, Types.Application>,
    internshipId : Common.InternshipId,
  ) : [Types.Application] {
    applications.values().filter(func(app : Types.Application) : Bool {
        app.internshipId == internshipId;
      }).toArray();
  };

  public func updateApplicationStatus(
    applications : Map.Map<Common.ApplicationId, Types.Application>,
    applicationId : Common.ApplicationId,
    status : Types.ApplicationStatus,
  ) : Bool {
    switch (applications.get(applicationId)) {
      case null { false };
      case (?existing) {
        applications.add(applicationId, { existing with status = status });
        true;
      };
    };
  };

  public func countPendingApplications(
    applications : Map.Map<Common.ApplicationId, Types.Application>,
  ) : Nat {
    applications.foldLeft(0, func(acc : Nat, _k : Common.ApplicationId, app : Types.Application) : Nat {
      switch (app.status) {
        case (#Pending) { acc + 1 };
        case (_) { acc };
      };
    });
  };
};
