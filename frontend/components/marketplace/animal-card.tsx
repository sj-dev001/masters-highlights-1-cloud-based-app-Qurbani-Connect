import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Weight, Calendar } from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface AnimalCardProps {
  animal: {
    _id: string;
    name: string;
    category: string;
    breed: string;
    weight: number;
    age: number;
    price: number;
    location: string;
    images: string[];
    status: string;
    createdAt: string;
  };
}

export function AnimalCard({ animal }: AnimalCardProps) {
  return (
    <Link href={`/marketplace/${animal._id}`}>
      <Card className="overflow-hidden transition-all hover:shadow-lg">
        <div className="aspect-[4/3] overflow-hidden bg-muted">
          {animal.images?.[0] ? (
            <img
              src={animal.images[0]}
              alt={animal.name}
              className="h-full w-full object-cover transition-transform hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              No Image
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <Badge variant="secondary">{animal.category}</Badge>
            {animal.status === "available" ? (
              <Badge variant="success">Available</Badge>
            ) : (
              <Badge variant="destructive">Sold</Badge>
            )}
          </div>
          <h3 className="mt-2 font-semibold">{animal.name}</h3>
          <p className="text-sm text-muted-foreground">{animal.breed}</p>
          <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Weight className="h-3 w-3" /> {animal.weight} kg
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" /> {animal.age} yrs
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" /> {animal.location}
            </span>
          </div>
        </CardContent>
        <CardFooter className="border-t p-4 pt-3">
          <p className="text-lg font-bold text-primary">{formatPrice(animal.price)}</p>
        </CardFooter>
      </Card>
    </Link>
  );
}
