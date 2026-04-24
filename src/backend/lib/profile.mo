import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Types "../types/profile";
import Common "../types/common";

module {
  public func saveProfile(
    profiles : Map.Map<Common.UserId, Types.StudentProfile>,
    userId : Common.UserId,
    input : Types.StudentProfileInput,
  ) : () {
    let profile : Types.StudentProfile = {
      userId = userId;
      name = input.name;
      email = input.email;
      cgpa = input.cgpa;
      registrationDate = Time.now();
    };
    profiles.add(userId, profile);
  };

  public func getProfile(
    profiles : Map.Map<Common.UserId, Types.StudentProfile>,
    userId : Common.UserId,
  ) : ?Types.StudentProfile {
    profiles.get(userId);
  };

  public func listProfiles(
    profiles : Map.Map<Common.UserId, Types.StudentProfile>,
  ) : [Types.StudentProfile] {
    profiles.values().toArray();
  };
};
