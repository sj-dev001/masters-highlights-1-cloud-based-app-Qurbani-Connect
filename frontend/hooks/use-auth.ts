import type { Role } from "@/types";

export function useAuth() {
  const user = null;
  const isLoaded = true;
  const isSignedIn = false;

  const role = null as Role | null;
  const isAdmin = false;
  const isFarmer = false;
  const isBuyer = true;
  const isTransporter = false;

  return {
    user,
    isLoaded,
    isSignedIn,
    role,
    isAdmin,
    isFarmer,
    isBuyer,
    isTransporter,
  };
}
