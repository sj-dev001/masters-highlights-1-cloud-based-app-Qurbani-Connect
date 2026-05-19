import mongoose from "mongoose";

const FarmerProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    farmName: { type: String },
    farmDescription: { type: String },
    farmLocation: { type: String },
    farmSize: { type: Number },
    yearsInBusiness: { type: Number },
    phone: { type: String },
    website: { type: String },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.FarmerProfile ||
  mongoose.model("FarmerProfile", FarmerProfileSchema);
