"use client";

import { useState, useEffect } from "react";

export function useWishlist() {
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/v1/wishlist")
      .then((res) => res.json())
      .then((data) => {
        if (data.animalIds) setWishlistIds(data.animalIds);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const toggleWishlist = async (animalId: string) => {
    const isFavorited = wishlistIds.includes(animalId);
    try {
      if (isFavorited) {
        await fetch("/api/v1/wishlist", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ animalId }),
        });
        setWishlistIds((prev) => prev.filter((id) => id !== animalId));
      } else {
        await fetch("/api/v1/wishlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ animalId }),
        });
        setWishlistIds((prev) => [...prev, animalId]);
      }
    } catch (err) {
      console.error("Failed to update wishlist", err);
    }
  };

  const isInWishlist = (animalId: string) => wishlistIds.includes(animalId);

  return { wishlistIds, loading, toggleWishlist, isInWishlist };
}
