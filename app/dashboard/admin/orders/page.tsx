"use client";

import { EmptyState } from "@/components/shared/empty-state";

export default function AdminOrdersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">Order Management</h1>
      <EmptyState title="No orders" description="All platform orders will appear here." />
    </div>
  );
}
