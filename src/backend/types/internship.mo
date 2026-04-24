import Common "common";

module {
  public type Company = {
    id : Common.CompanyId;
    name : Text;
    description : Text;
    location : Text;
  };

  public type CompanyInput = {
    name : Text;
    description : Text;
    location : Text;
  };

  public type Internship = {
    id : Common.InternshipId;
    companyId : Common.CompanyId;
    title : Text;
    description : Text;
    requiredCGPA : Float;
    stipend : Nat;
    slots : Nat;
  };

  public type InternshipInput = {
    companyId : Common.CompanyId;
    title : Text;
    description : Text;
    requiredCGPA : Float;
    stipend : Nat;
    slots : Nat;
  };

  public type ApplicationStatus = {
    #Pending;
    #Shortlisted;
    #Selected;
    #Rejected;
  };

  public type Application = {
    id : Common.ApplicationId;
    studentId : Common.UserId;
    internshipId : Common.InternshipId;
    status : ApplicationStatus;
    appliedAt : Common.Timestamp;
  };
};
