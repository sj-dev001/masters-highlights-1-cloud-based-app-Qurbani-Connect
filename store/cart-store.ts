import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  animalId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (animalId: string) => void;
  updateQuantity: (animalId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const existing = get().items.find((i) => i.animalId === item.animalId);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.animalId === item.animalId
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          });
        } else {
          set({ items: [...get().items, { ...item, quantity: 1 }] });
        }
      },
      removeItem: (animalId) => {
        set({ items: get().items.filter((i) => i.animalId !== animalId) });
      },
      updateQuantity: (animalId, quantity) => {
        set({
          items: get().items.map((i) =>
            i.animalId === animalId ? { ...i, quantity } : i
          ),
        });
      },
      clearCart: () => set({ items: [] }),
      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      totalPrice: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    { name: "cart-storage" }
  )
);
