"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ANIMAL_CATEGORIES } from "@/lib/constants";
import { Upload } from "lucide-react";
import toast from "react-hot-toast";

export default function NewListingPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [images, setImages] = useState<string[]>([]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;

    const formData = new FormData();
    for (const file of Array.from(files)) {
      formData.append("file", file);
    }

    toast.success("Images uploaded (simulated)");
    setImages(["https://placehold.co/600x400/green/white"]);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const formData = new FormData(e.currentTarget);
      formData.set("images", JSON.stringify(images));
      formData.set("videos", "[]");

      const res = await fetch("/api/v1/animals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
      });

      if (!res.ok) throw new Error("Failed to create listing");

      toast.success("Listing created successfully!");
      router.push("/dashboard/farmer/listings");
    } catch (err) {
      toast.error("Failed to create listing");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Add New Listing</h1>
        <p className="text-muted-foreground">List your livestock for sale</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Livestock Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input id="name" name="name" required placeholder="e.g. Healthy Male Goat" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select name="category" required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {ANIMAL_CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="breed">Breed *</Label>
                <Input id="breed" name="breed" required placeholder="e.g. Galla Goat" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price (KES) *</Label>
                <Input id="price" name="price" type="number" required min="1" placeholder="25000" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg) *</Label>
                <Input id="weight" name="weight" type="number" required min="1" placeholder="35" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age (years) *</Label>
                <Input id="age" name="age" type="number" required min="1" max="50" placeholder="2" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="healthCondition">Health Condition *</Label>
                <Input id="healthCondition" name="healthCondition" required placeholder="Excellent" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="vaccinationStatus">Vaccination Status *</Label>
                <Input id="vaccinationStatus" name="vaccinationStatus" required placeholder="Fully vaccinated" />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="location">Location *</Label>
                <Input id="location" name="location" required placeholder="e.g. Nairobi, Kenya" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                name="description"
                required
                rows={4}
                placeholder="Describe your livestock, including health history, diet, and any other relevant details..."
              />
            </div>

            <div className="space-y-2">
              <Label>Images</Label>
              <div className="flex items-center gap-4">
                <Button type="button" variant="outline" className="gap-2" asChild>
                  <label className="cursor-pointer">
                    <Upload className="h-4 w-4" />
                    Upload Images
                    <input type="file" accept="image/*" multiple className="hidden" onChange={handleImageUpload} />
                  </label>
                </Button>
              </div>
              {images.length > 0 && (
                <p className="text-sm text-muted-foreground">{images.length} image(s) uploaded</p>
              )}
            </div>

            <div className="flex gap-4">
              <Button type="submit" disabled={submitting} className="flex-1">
                {submitting ? "Creating..." : "Create Listing"}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
