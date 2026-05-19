"use client";

import { useUser } from "@clerk/nextjs";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Truck, Package, MapPin, DollarSign } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";

export default function TransporterDashboard() {
  const { user } = useUser();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Transporter Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {user?.firstName || "Transporter"}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Active Deliveries" value="0" icon={Truck} />
        <StatsCard title="Completed" value="0" icon={Package} />
        <StatsCard title="Total Distance" value="0 km" icon={MapPin} />
        <StatsCard title="Earnings" value="KES 0" icon={DollarSign} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Current Deliveries</CardTitle>
          </CardHeader>
          <CardContent>
            <EmptyState
              title="No active deliveries"
              description="When deliveries are assigned to you, they will appear here."
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              <Link href="/dashboard/transporter/deliveries">
                <Button className="w-full">View All Deliveries</Button>
              </Link>
              <Link href="/dashboard/transporter/profile">
                <Button variant="outline" className="w-full">
                  Update Profile
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
