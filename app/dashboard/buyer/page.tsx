"use client";

import { useUser } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatsCard } from "@/components/dashboard/stats-card";
import { ShoppingBag, Heart, Package, Star } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";

export default function BuyerDashboard() {
  const { user } = useUser();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Buyer Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {user?.firstName || "Buyer"}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Orders" value="0" icon={ShoppingBag} />
        <StatsCard title="Wishlist" value="0" icon={Heart} />
        <StatsCard title="In Progress" value="0" icon={Package} />
        <StatsCard title="Reviews" value="0" icon={Star} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <EmptyState
              title="No orders yet"
              description="Start browsing livestock and place your first order."
              actionLabel="Browse Marketplace"
              actionHref="/marketplace"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              <Link href="/marketplace">
                <Button className="w-full">Browse Livestock</Button>
              </Link>
              <Link href="/wishlist">
                <Button variant="outline" className="w-full">
                  View Wishlist
                </Button>
              </Link>
              <Link href="/cart">
                <Button variant="outline" className="w-full">
                  View Cart
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
