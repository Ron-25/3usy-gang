"use client";

import { create } from "zustand";

interface UIState {
  menuOpen: boolean;
  searchOpen: boolean;
  quickAddSlug: string | null;
  sizeGuide: "tops" | "bottoms" | "headwear" | null;
  toast: { id: number; message: string } | null;
  setMenu: (v: boolean) => void;
  setSearch: (v: boolean) => void;
  openQuickAdd: (slug: string | null) => void;
  openSizeGuide: (chart: UIState["sizeGuide"]) => void;
  notify: (message: string) => void;
}

export const useUI = create<UIState>()((set) => ({
  menuOpen: false,
  searchOpen: false,
  quickAddSlug: null,
  sizeGuide: null,
  toast: null,
  setMenu: (menuOpen) => set({ menuOpen }),
  setSearch: (searchOpen) => set({ searchOpen }),
  openQuickAdd: (quickAddSlug) => set({ quickAddSlug }),
  openSizeGuide: (sizeGuide) => set({ sizeGuide }),
  notify: (message) => set({ toast: { id: Date.now(), message } }),
}));
