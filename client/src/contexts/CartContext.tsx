/** Mineral Precision reminder: cart feedback is calm, clear, and never distracts from the object. */
import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { Product } from "@/lib/catalog";

export type BagItem = {
  slug: string;
  finish: string;
  storage: string;
  quantity: number;
};

type CartContextValue = {
  items: BagItem[];
  add: (product: Product, finish: string, storage: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  count: number;
};

const CartContext = createContext<CartContextValue | null>(null);
const KEY = "lumen-bag";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "[]") as BagItem[];
    } catch {
      return [];
    }
  });

  useEffect(() => localStorage.setItem(KEY, JSON.stringify(items)), [items]);

  const value = useMemo<CartContextValue>(() => ({
    items,
    add: (product, finish, storage) => {
      setItems((current) => {
        const found = current.find((item) => item.slug === product.slug && item.finish === finish && item.storage === storage);
        return found
          ? current.map((item) => item === found ? { ...item, quantity: item.quantity + 1 } : item)
          : [...current, { slug: product.slug, finish, storage, quantity: 1 }];
      });
    },
    updateQuantity: (slug, quantity) => setItems((current) => current
      .map((item) => item.slug === slug ? { ...item, quantity: Math.max(0, quantity) } : item)
      .filter((item) => item.quantity > 0)),
    remove: (slug) => setItems((current) => current.filter((item) => item.slug !== slug)),
    clear: () => setItems([]),
    count: items.reduce((total, item) => total + item.quantity, 0),
  }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}

