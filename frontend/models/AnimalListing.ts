import mongoose from "mongoose";

const AnimalListingSchema = new mongoose.Schema(
  {
    farmerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: { type: String, required: true },
    description: { type: String },
    category: {
      type: String,
      enum: ["goat", "cow", "camel", "sheep"],
      required: true,
    },
    breed: { type: String },
    weight: { type: Number },
    age: { type: Number },
    price: { type: Number, required: true },
    currency: { type: String, default: "KES" },
    healthCondition: { type: String },
    vaccinationStatus: { type: String },
    location: { type: String },
    images: [{ type: String }],
    videos: [{ type: String }],
    status: {
      type: String,
      enum: ["available", "sold", "pending"],
      default: "available",
    },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

AnimalListingSchema.index({ category: 1 });
AnimalListingSchema.index({ status: 1 });
AnimalListingSchema.index({ price: 1 });
AnimalListingSchema.index({ farmerId: 1 });

export default mongoose.models.AnimalListing ||
  mongoose.model("AnimalListing", AnimalListingSchema);
