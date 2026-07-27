import mongoose from "mongoose";

const DeliverySchema = new mongoose.Schema(
  {
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
    },
    buyerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    farmerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    transporterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    pickupAddress: { type: String },
    deliveryAddress: { type: String },
    status: {
      type: String,
      enum: ["pending", "picked_up", "in_transit", "delivered"],
      default: "pending",
    },
    estimatedDeliveryDate: { type: Date },
    deliveredAt: { type: Date },
    trackingNotes: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.Delivery ||
  mongoose.model("Delivery", DeliverySchema);
