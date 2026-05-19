"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Edit, Trash2 } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingState } from "@/components/shared/loading-state";
import { formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";

export default function FarmerListings() {
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchListings = async () => {
    try {
      const res = await fetch("/api/v1/animals?status=&limit=100");
      const data = await res.json();
      setListings(data.animals || []);
    } catch (err) {
      console.error("Failed to fetch listings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this listing?")) return;
    try {
      const res = await fetch(`/api/v1/animals/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      toast.success("Listing deleted");
      fetchListings();
    } catch (err) {
      toast.error("Failed to delete listing");
    }
  };

  if (loading) return <div className="mx-auto max-w-7xl px-4 py-8"><LoadingState variant="list" /></div>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Listings</h1>
          <p className="text-muted-foreground">Manage your livestock listings</p>
        </div>
        <Link href="/dashboard/farmer/listings/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Add New
          </Button>
        </Link>
      </div>

      {listings.length === 0 ? (
        <Card>
          <CardContent>
            <EmptyState
              title="No listings yet"
              description="Create your first livestock listing to start selling."
              actionLabel="Add Listing"
              actionHref="/dashboard/farmer/listings/new"
            />
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {listings.map((listing) => (
            <Card key={listing._id}>
              <CardContent className="flex items-center gap-4 p-4">
                <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                  {listing.images?.[0] ? (
                    <img src={listing.images[0]} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                      No img
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold truncate">{listing.name}</h3>
                  <p className="text-sm text-muted-foreground">{listing.breed} - {listing.category}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="font-medium text-primary">{formatPrice(listing.price)}</span>
                    <Badge variant={listing.status === "available" ? "success" : "secondary"}>
                      {listing.status}
                    </Badge>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link href={`/dashboard/farmer/listings/${listing._id}/edit`}>
                    <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                  </Link>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(listing._id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
