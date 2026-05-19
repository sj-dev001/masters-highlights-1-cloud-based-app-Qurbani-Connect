"use client";

import { useState, useCallback, useEffect } from "react";
import { AnimalCard } from "@/components/marketplace/animal-card";
import { SearchBar } from "@/components/marketplace/search-bar";
import { Filters } from "@/components/marketplace/filters";
import { Pagination } from "@/components/marketplace/pagination";
import { LoadingState } from "@/components/shared/loading-state";
import { ErrorState } from "@/components/shared/error-state";
import { EmptyState } from "@/components/shared/empty-state";
import { ITEMS_PER_PAGE } from "@/lib/constants";

export default function MarketplacePage() {
  const [animals, setAnimals] = useState<any[]>([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [filters, setFilters] = useState({
    search: "",
    category: "",
    minPrice: "",
    maxPrice: "",
    breed: "",
    location: "",
    sort: "newest",
  });
  const [page, setPage] = useState(1);

  const fetchAnimals = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.set("search", filters.search);
      if (filters.category) params.set("category", filters.category);
      if (filters.minPrice) params.set("minPrice", filters.minPrice);
      if (filters.maxPrice) params.set("maxPrice", filters.maxPrice);
      if (filters.breed) params.set("breed", filters.breed);
      if (filters.location) params.set("location", filters.location);
      if (filters.sort) params.set("sort", filters.sort);
      params.set("page", String(page));
      params.set("limit", String(ITEMS_PER_PAGE));

      const res = await fetch(`/api/v1/animals?${params}`);
      if (!res.ok) throw new Error("Failed to fetch animals");
      const data = await res.json();
      setAnimals(data.animals);
      setPagination(data.pagination);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    fetchAnimals();
  }, [fetchAnimals]);

  const handleSearch = useCallback((value: string) => {
    setFilters((prev) => ({ ...prev, search: value }));
    setPage(1);
  }, []);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      search: "",
      category: "",
      minPrice: "",
      maxPrice: "",
      breed: "",
      location: "",
      sort: "newest",
    });
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Marketplace</h1>
        <p className="mt-2 text-muted-foreground">
          Browse healthy livestock from verified farmers
        </p>
      </div>

      <div className="mb-6">
        <SearchBar onSearch={handleSearch} />
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside>
          <Filters
            filters={filters}
            onFilterChange={handleFilterChange}
            onClear={handleClearFilters}
          />
        </aside>

        <div>
          {loading ? (
            <LoadingState count={6} variant="card" />
          ) : error ? (
            <ErrorState message={error} onRetry={fetchAnimals} />
          ) : animals.length === 0 ? (
            <EmptyState
              title="No livestock found"
              description="Try adjusting your search or filter criteria."
              actionLabel="Clear Filters"
              actionHref="/marketplace"
            />
          ) : (
            <>
              <div className="mb-4 text-sm text-muted-foreground">
                {pagination.total} animal{pagination.total !== 1 ? "s" : ""} found
              </div>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {animals.map((animal) => (
                  <AnimalCard key={animal._id} animal={animal} />
                ))}
              </div>
              <div className="mt-8">
                <Pagination
                  currentPage={pagination.page}
                  totalPages={pagination.totalPages}
                  onPageChange={setPage}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
