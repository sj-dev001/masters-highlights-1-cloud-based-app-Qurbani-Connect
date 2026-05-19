"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ANIMAL_CATEGORIES, SORT_OPTIONS } from "@/lib/constants";

interface FiltersProps {
  filters: {
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    breed?: string;
    location?: string;
    sort?: string;
  };
  onFilterChange: (key: string, value: string) => void;
  onClear: () => void;
}

export function Filters({ filters, onFilterChange, onClear }: FiltersProps) {
  return (
    <div className="space-y-4 rounded-lg border bg-card p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Filters</h3>
        <Button variant="ghost" size="sm" onClick={onClear}>
          Clear
        </Button>
      </div>

      <div className="space-y-2">
        <Label>Category</Label>
        <Select value={filters.category || ""} onValueChange={(v) => onFilterChange("category", v)}>
          <SelectTrigger>
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Categories</SelectItem>
            {ANIMAL_CATEGORIES.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Price Range</Label>
        <div className="flex gap-2">
          <Input
            placeholder="Min"
            type="number"
            value={filters.minPrice || ""}
            onChange={(e) => onFilterChange("minPrice", e.target.value)}
          />
          <Input
            placeholder="Max"
            type="number"
            value={filters.maxPrice || ""}
            onChange={(e) => onFilterChange("maxPrice", e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Breed</Label>
        <Input
          placeholder="Search breed..."
          value={filters.breed || ""}
          onChange={(e) => onFilterChange("breed", e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label>Location</Label>
        <Input
          placeholder="Search location..."
          value={filters.location || ""}
          onChange={(e) => onFilterChange("location", e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label>Sort By</Label>
        <Select value={filters.sort || "newest"} onValueChange={(v) => onFilterChange("sort", v)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
