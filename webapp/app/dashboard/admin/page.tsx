"use client";

import { StatsCard } from "@/components/dashboard/stats-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Package, ShoppingCart, DollarSign, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">Platform management and analytics</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Users" value="0" icon={Users} description="Registered users" />
        <StatsCard title="Total Listings" value="0" icon={Package} description="Active listings" />
        <StatsCard title="Total Orders" value="0" icon={ShoppingCart} description="All orders" />
        <StatsCard title="Revenue" value="KES 0" icon={DollarSign} description="Total revenue" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Platform Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "Buyers", value: "0", icon: Users },
              { label: "Farmers", value: "0", icon: Users },
              { label: "Transporters", value: "0", icon: TrendingUp },
              { label: "Active Listings", value: "0", icon: Package },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-lg border p-3">
                <div className="flex items-center gap-3">
                  <item.icon className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">{item.label}</span>
                </div>
                <span className="text-lg font-bold">{item.value}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              <a href="/dashboard/admin/users"><div className="cursor-pointer rounded-lg border p-3 font-medium hover:bg-muted">Manage Users</div></a>
              <a href="/dashboard/admin/listings"><div className="cursor-pointer rounded-lg border p-3 font-medium hover:bg-muted">Manage Listings</div></a>
              <a href="/dashboard/admin/orders"><div className="cursor-pointer rounded-lg border p-3 font-medium hover:bg-muted">Manage Orders</div></a>
              <a href="/dashboard/admin/payments"><div className="cursor-pointer rounded-lg border p-3 font-medium hover:bg-muted">View Payments</div></a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
