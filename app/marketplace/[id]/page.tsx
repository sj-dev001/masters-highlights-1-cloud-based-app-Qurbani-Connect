"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { LoadingState } from "@/components/shared/loading-state";
import { ErrorState } from "@/components/shared/error-state";
import { AnimalCard } from "@/components/marketplace/animal-card";
import { useAuth } from "@/hooks/use-auth";
import { useCartStore } from "@/store/cart-store";
import { formatPrice, formatDate } from "@/lib/utils";
import {
  MapPin,
  Weight,
  Calendar,
  Heart,
  ShoppingCart,
  MessageCircle,
  Shield,
  Syringe,
} from "lucide-react";
import toast from "react-hot-toast";

export default function AnimalDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { isSignedIn } = useAuth();
  const addToCart = useCartStore((s) => s.addItem);
  const [animal, setAnimal] = useState<any>(null);
  const [similar, setSimilar] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnimal = async () => {
      try {
        const res = await fetch(`/api/v1/animals/${params.id}`);
        if (!res.ok) throw new Error("Animal not found");
        const data = await res.json();
        setAnimal(data);
        if (data.category) {
          const simRes = await fetch(
            `/api/v1/animals?category=${data.category}&limit=4&status=available`
          );
          const simData = await simRes.json();
          setSimilar((simData.animals || []).filter((a: any) => a._id !== data._id));
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load animal");
      } finally {
        setLoading(false);
      }
    };
    fetchAnimal();
  }, [params.id]);

  const handleAddToCart = () => {
    if (!isSignedIn) {
      router.push("/sign-in");
      return;
    }
    addToCart({
      animalId: animal._id,
      name: animal.name,
      price: animal.price,
      image: animal.images?.[0] || "",
      quantity: 1,
    });
    toast.success("Added to cart");
  };

  if (loading) return <div className="mx-auto max-w-7xl px-4 py-8"><LoadingState variant="detail" /></div>;
  if (error) return <div className="mx-auto max-w-7xl px-4 py-8"><ErrorState message={error} onRetry={() => window.location.reload()} /></div>;
  if (!animal) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <div className="aspect-square overflow-hidden rounded-xl bg-muted">
            {animal.images?.[0] ? (
              <img
                src={animal.images[0]}
                alt={animal.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-muted-foreground">
                No Image Available
              </div>
            )}
          </div>
          {animal.images?.length > 1 && (
            <div className="mt-4 flex gap-2 overflow-x-auto">
              {animal.images.slice(1).map((img: string, i: number) => (
                <img
                  key={i}
                  src={img}
                  alt={`${animal.name} ${i + 2}`}
                  className="h-20 w-20 rounded-md object-cover"
                />
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold">{animal.name}</h1>
                <p className="mt-1 text-lg text-muted-foreground">{animal.breed}</p>
              </div>
              <Badge variant={animal.status === "available" ? "success" : "secondary"}>
                {animal.status}
              </Badge>
            </div>
            <p className="mt-4 text-3xl font-bold text-primary">
              {formatPrice(animal.price)}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 text-sm">
            <span className="flex items-center gap-1">
              <Weight className="h-4 w-4 text-muted-foreground" /> {animal.weight} kg
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4 text-muted-foreground" /> {animal.age} years old
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4 text-muted-foreground" /> {animal.location}
            </span>
          </div>

          <Separator />

          <div className="space-y-3">
            <h3 className="font-semibold">Description</h3>
            <p className="text-sm text-muted-foreground">{animal.description}</p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold">Health & Care</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2 rounded-lg border p-3">
                <Shield className="h-4 w-4 text-green-600" />
                <div>
                  <p className="text-xs text-muted-foreground">Health</p>
                  <p className="font-medium">{animal.healthCondition}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-lg border p-3">
                <Syringe className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-xs text-muted-foreground">Vaccination</p>
                  <p className="font-medium">{animal.vaccinationStatus}</p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          <div className="flex gap-3">
            <Button size="lg" className="flex-1 gap-2" onClick={handleAddToCart}>
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </Button>
            <Button size="lg" variant="outline" className="gap-2">
              <Heart className="h-4 w-4" />
              Save
            </Button>
            <Button size="lg" variant="outline" className="gap-2">
              <MessageCircle className="h-4 w-4" />
              Chat
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            Listed on {formatDate(animal.createdAt)}
          </p>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">Similar Livestock</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {similar.map((a: any) => (
              <AnimalCard key={a._id} animal={a} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
