"use client";

import { EmptyState } from "@/components/shared/empty-state";

export default function AdminListingsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">Manage Listings</h1>
      <EmptyState title="No listings to review" description="All livestock listings will appear here for moderation." />
    </div>
  );
}
