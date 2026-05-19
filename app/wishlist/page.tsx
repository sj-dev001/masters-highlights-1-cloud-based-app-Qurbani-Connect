"use client";

import { useEffect, useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingState } from "@/components/shared/loading-state";

export default function WishlistPage() {
  const [animals, setAnimals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await fetch("/api/v1/wishlist");
        const data = await res.json();
        if (data.animalIds?.length) {
          const promises = data.animalIds.map((id: string) =>
            fetch(`/api/v1/animals/${id}`).then((r) => r.json())
          );
          const results = await Promise.all(promises);
          setAnimals(results.filter(Boolean));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchWishlist();
  }, []);

  if (loading) return <div className="mx-auto max-w-7xl px-4 py-8"><LoadingState variant="card" count={4} /></div>;

  if (animals.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <EmptyState
          title="Your wishlist is empty"
          description="Save your favorite livestock for later."
          actionLabel="Browse Marketplace"
          actionHref="/marketplace"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold">My Wishlist</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {animals.map((animal: any) => (
          <div key={animal._id} className="rounded-lg border p-4">
            <p>{animal.name}</p>
            <p className="text-sm text-muted-foreground">{animal.breed}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
