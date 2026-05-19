import { useUser } from "@clerk/nextjs";
import type { Role } from "@/types";

export function useAuth() {
  const { user, isLoaded, isSignedIn } = useUser();

  const role = (user?.publicMetadata?.role as Role) || null;
  const isAdmin = role === "admin";
  const isFarmer = role === "farmer";
  const isBuyer = role === "buyer" || !role;
  const isTransporter = role === "transporter";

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
