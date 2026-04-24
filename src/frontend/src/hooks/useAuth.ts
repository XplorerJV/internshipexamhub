import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { StudentProfile } from "../types";
import { UserRole } from "../types";

export function useCallerProfile() {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  const query = useQuery<StudentProfile | null>({
    queryKey: ["currentUserProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useCallerRole() {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  return useQuery<UserRole>({
    queryKey: ["callerRole"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}

export function useAuth() {
  const {
    login,
    clear,
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    identity,
    loginStatus,
  } = useInternetIdentity();
  const queryClient = useQueryClient();

  const {
    data: profile,
    isLoading: profileLoading,
    isFetched,
  } = useCallerProfile();
  const { data: role, isLoading: roleLoading } = useCallerRole();

  const handleLogin = () => {
    login();
  };

  const handleLogout = () => {
    clear();
    queryClient.clear();
  };

  const isAdmin = role === UserRole.admin;
  const isUser = role === UserRole.user;
  const needsProfile =
    isAuthenticated && !profileLoading && isFetched && profile === null;

  return {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    isAdmin,
    isUser,
    identity,
    loginStatus,
    profile,
    profileLoading,
    role,
    roleLoading,
    needsProfile,
    handleLogin,
    handleLogout,
  };
}
