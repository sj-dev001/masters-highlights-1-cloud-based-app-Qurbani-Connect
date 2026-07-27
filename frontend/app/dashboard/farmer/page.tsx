"use client";

import { useUser } from "@clerk/nextjs";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, TrendingUp, Users, DollarSign } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";

export default function FarmerDashboard() {
  const { user } = useUser();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Farmer Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {user?.firstName || "Farmer"}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Listings" value="0" icon={Package} />
        <StatsCard title="Active Orders" value="0" icon={TrendingUp} />
        <StatsCard title="Total Buyers" value="0" icon={Users} />
        <StatsCard title="Revenue" value="KES 0" icon={DollarSign} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <EmptyState
              title="No orders yet"
              description="When buyers place orders, they will appear here."
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              <Link href="/dashboard/farmer/listings/new">
                <Button className="w-full">Add New Listing</Button>
              </Link>
              <Link href="/dashboard/farmer/listings">
                <Button variant="outline" className="w-full">
                  Manage Listings
                </Button>
              </Link>
              <Link href="/dashboard/farmer/analytics">
                <Button variant="outline" className="w-full">
                  View Analytics
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
