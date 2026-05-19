"use client";

import { useState, useEffect } from "react";

interface FetchAnimalsParams {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  breed?: string;
  location?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export function useAnimals(params: FetchAnimalsParams = {}) {
  const [data, setData] = useState<{ animals: any[]; pagination: any } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnimals = async () => {
      setLoading(true);
      try {
        const searchParams = new URLSearchParams();
        if (params.search) searchParams.set("search", params.search);
        if (params.category) searchParams.set("category", params.category);
        if (params.minPrice) searchParams.set("minPrice", String(params.minPrice));
        if (params.maxPrice) searchParams.set("maxPrice", String(params.maxPrice));
        if (params.breed) searchParams.set("breed", params.breed);
        if (params.location) searchParams.set("location", params.location);
        if (params.sort) searchParams.set("sort", params.sort);
        if (params.page) searchParams.set("page", String(params.page));
        if (params.limit) searchParams.set("limit", String(params.limit));

        const res = await fetch(`/api/v1/animals?${searchParams}`);
        if (!res.ok) throw new Error("Failed to fetch animals");
        const json = await res.json();
        setData(json);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchAnimals();
  }, [JSON.stringify(params)]);

  return { data, loading, error };
}
