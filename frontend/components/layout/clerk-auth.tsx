"use client";

import Link from "next/link";

interface ClerkAuthProps {
  dashboardLinks: Record<string, { label: string; href: string }[]>;
}

export default function ClerkAuth({ dashboardLinks }: ClerkAuthProps) {
  const role = null;
  const roleLinks: Array<{ label: string; href: string }> = [];

  return (
    <>
      {roleLinks.length > 0 && (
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

      <Link
        href="/sign-in"
        className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90"
      >
        Sign In
      </Link>
    </>
  );
}
