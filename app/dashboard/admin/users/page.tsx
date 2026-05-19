"use client";

import { EmptyState } from "@/components/shared/empty-state";

export default function AdminUsersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">User Management</h1>
      <EmptyState title="No users to display" description="User management interface will display here." />
    </div>
  );
}
