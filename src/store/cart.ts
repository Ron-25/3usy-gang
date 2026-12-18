"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartLine, Size } from "@/lib/types";
import { getProductById } from "@/lib/catalog";

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  lastAdded?: string;
  add: (line: Omit<CartLine, "quantity">, qty?: number) => void;
  setQty: (productId: string, size: Size, qty: number) => void;
  remove: (productId: string, size: Size) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
}

const MAX_PER_LINE = 10;

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isOpen: false,
      add: (line, qty = 1) => {
        const product = getProductById(line.productId);
        const available = product?.stock[line.size] ?? 0;
        const lines = [...get().lines];
        const i = lines.findIndex((l) => l.productId === line.productId && l.size === line.size);
        const limit = Math.min(MAX_PER_LINE, available);
        if (i >= 0) lines[i] = { ...lines[i], quantity: Math.min(limit, lines[i].quantity + qty) };
        else lines.unshift({ ...line, quantity: Math.min(limit, qty) });
        set({ lines, isOpen: true, lastAdded: `${line.productId}-${line.size}` });
      },
      setQty: (productId, size, qty) => {
        const product = getProductById(productId);
        const limit = Math.min(MAX_PER_LINE, product?.stock[size] ?? 0);
        set({
          lines: get()
            .lines.map((l) => (l.productId === productId && l.size === size ? { ...l, quantity: Math.min(limit, qty) } : l))
            .filter((l) => l.quantity > 0),
        });
      },
      remove: (productId, size) => set({ lines: get().lines.filter((l) => !(l.productId === productId && l.size === size)) }),
      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    {
      name: "3usy-cart",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ lines: s.lines }),
    },
  ),
);

export const cartTotals = (lines: CartLine[]) => {
  let subtotal = 0;
  let count = 0;
  for (const l of lines) {
    const p = getProductById(l.productId);
    if (!p) continue;
    subtotal += p.price * l.quantity;
    count += l.quantity;
  }
  return { subtotal, count };
};
