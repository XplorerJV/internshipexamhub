import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ProfileLib "../lib/profile";
import Types "../types/profile";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  profiles : Map.Map<Common.UserId, Types.StudentProfile>,
) {
  /// Save or update the calling student's profile
  public shared ({ caller }) func saveCallerUserProfile(input : Types.StudentProfileInput) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to save profile");
    };
    ProfileLib.saveProfile(profiles, caller, input);
  };

  /// Get the calling user's own profile
  public query ({ caller }) func getCallerUserProfile() : async ?Types.StudentProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view profile");
    };
    ProfileLib.getProfile(profiles, caller);
  };

  /// Get a specific user's profile (self or admin)
  public query ({ caller }) func getUserProfile(userId : Common.UserId) : async ?Types.StudentProfile {
    if (not Principal.equal(caller, userId) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    ProfileLib.getProfile(profiles, userId);
  };

  /// Admin: list all student profiles
  public query ({ caller }) func listStudentProfiles() : async [Types.StudentProfile] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    ProfileLib.listProfiles(profiles);
  };
};
