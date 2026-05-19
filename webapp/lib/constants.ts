export const ANIMAL_CATEGORIES = ["goat", "cow", "camel", "sheep"] as const;

export const ORDER_STATUSES = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"] as const;

export const DELIVERY_STATUSES = ["pending", "picked_up", "in_transit", "delivered"] as const;

export const SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Weight: Low to High", value: "weight_asc" },
  { label: "Weight: High to Low", value: "weight_desc" },
] as const;

export const ITEMS_PER_PAGE = 12;

export const ROLES = {
  BUYER: "buyer",
  FARMER: "farmer",
  ADMIN: "admin",
  TRANSPORTER: "transporter",
} as const;
