"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimalCard } from "@/components/marketplace/animal-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function FeaturedLivestock() {
  const [animals, setAnimals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/v1/animals?limit=4&sort=newest")
      .then((res) => res.json())
      .then((data) => setAnimals(data.animals || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-20 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Featured Livestock</h2>
            <p className="mt-2 text-muted-foreground">Healthy animals from trusted farmers</p>
          </div>
          <Link href="/marketplace">
            <Button variant="outline">View All</Button>
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="h-48 w-full rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))
            : animals.map((animal) => (
                <AnimalCard key={animal._id} animal={animal} />
              ))}
        </div>
      </div>
    </section>
  );
}
