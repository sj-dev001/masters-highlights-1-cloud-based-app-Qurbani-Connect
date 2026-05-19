export type Role = "buyer" | "farmer" | "admin" | "transporter";

export type AnimalCategory = "goat" | "cow" | "camel" | "sheep";

export type AnimalStatus = "available" | "sold" | "pending";

export type OrderStatus = "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";

export type DeliveryStatus = "pending" | "picked_up" | "in_transit" | "delivered";

export type PaymentStatus = "pending" | "completed" | "failed" | "refunded";

export type PaymentMethod = "stripe" | "mpesa";

export interface ClerkMetadata {
  role: Role;
  onboardingComplete?: boolean;
}
