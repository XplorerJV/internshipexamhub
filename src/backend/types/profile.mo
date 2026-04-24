import Common "common";

module {
  public type StudentProfile = {
    userId : Common.UserId;
    name : Text;
    email : Text;
    cgpa : Float;
    registrationDate : Common.Timestamp;
  };

  public type StudentProfileInput = {
    name : Text;
    email : Text;
    cgpa : Float;
  };
};
