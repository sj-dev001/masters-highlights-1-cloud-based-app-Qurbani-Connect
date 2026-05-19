"use client";

import { useAuth } from "@clerk/nextjs";
import { SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";

interface ClerkAuthProps {
  dashboardLinks: Record<string, { label: string; href: string }[]>;
}

export default function ClerkAuth({ dashboardLinks }: ClerkAuthProps) {
  const { isSignedIn, sessionClaims } = useAuth();
  const role = (sessionClaims?.metadata as { role?: string })?.role;
  const roleLinks = role ? dashboardLinks[role] || [] : [];

  return (
    <>
      {isSignedIn && roleLinks.length > 0 && (
        <div className="hidden md:flex items-center gap-4 border-l pl-4 ml-2">
          {roleLinks.slice(0, 2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

      {isSignedIn ? (
        <UserButton afterSignOutUrl="/" />
      ) : (
        <SignInButton mode="modal">
          <button className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90">
            Sign In
          </button>
        </SignInButton>
      )}
    </>
  );
}
