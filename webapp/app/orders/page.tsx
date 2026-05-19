"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingState } from "@/components/shared/loading-state";
import { formatPrice, formatDate } from "@/lib/utils";
import Link from "next/link";

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/v1/orders")
      .then((res) => res.json())
      .then(setOrders)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="mx-auto max-w-7xl px-4 py-8"><LoadingState variant="list" /></div>;

  if (orders.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <EmptyState
          title="No orders yet"
          description="Place your first order from the marketplace."
          actionLabel="Browse Marketplace"
          actionHref="/marketplace"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold">My Orders</h1>
      <div className="space-y-4">
        {orders.map((order: any) => (
          <Card key={order._id}>
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <p className="font-semibold">Order #{order._id.slice(-8)}</p>
                <p className="text-sm text-muted-foreground">{formatDate(order.createdAt)}</p>
                <p className="mt-1 font-medium text-primary">{formatPrice(order.totalAmount)}</p>
              </div>
              <div className="text-right">
                <Badge variant={order.status === "delivered" ? "success" : "warning"}>
                  {order.status}
                </Badge>
                <div className="mt-2">
                  <Link href={`/orders/${order._id}`}>
                    <Button variant="outline" size="sm">View Details</Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
