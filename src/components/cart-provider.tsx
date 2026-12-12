"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { getProductBySku, type Product } from "@/data/catalog";

const STORAGE_KEY = "3dp3.cart.v1";
const CART_EVENT = "3dp3-cart";
const MAX_QTY = 10;

type StoredLine = { sku: string; quantity: number };
type StoredCart = { v: 1; lines: StoredLine[] };

export type CartLine = { product: Product; quantity: number };

type CartData = {
  lines: CartLine[];
  count: number;
  subtotalCents: number;
  add: (sku: string, quantity?: number) => void;
  setQty: (sku: string, quantity: number) => void;
  remove: (sku: string) => void;
};

type CartUi = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const EMPTY: StoredCart = { v: 1, lines: [] };

const CartDataContext = createContext<CartData | null>(null);
const CartUiContext = createContext<CartUi | null>(null);

function isLine(value: unknown): value is StoredLine {
  if (!value || typeof value !== "object") return false;
  const line = value as { sku?: unknown; quantity?: unknown };
  return typeof line.sku === "string" && typeof line.quantity === "number";
}

function sanitize(lines: StoredLine[]): StoredLine[] {
  const merged = new Map<string, number>();
  for (const line of lines) {
    if (!getProductBySku(line.sku)) continue;
    const quantity = Math.floor(line.quantity);
    if (!Number.isFinite(quantity) || quantity < 1) continue;
    const next = Math.min(MAX_QTY, (merged.get(line.sku) ?? 0) + quantity);
    merged.set(line.sku, next);
  }
  return [...merged.entries()].map(([sku, quantity]) => ({ sku, quantity }));
}

function decode(raw: string | null): StoredCart {
  if (!raw) return EMPTY;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return EMPTY;
    const lines = (parsed as { lines?: unknown }).lines;
    if (!Array.isArray(lines)) return EMPTY;
    const clean = sanitize(lines.filter(isLine));
    if (clean.length === 0) return EMPTY;
    return { v: 1, lines: clean };
  } catch {
    return EMPTY;
  }
}

let snapshot: StoredCart = EMPTY;
let snapshotRaw: string | null | undefined;

function getClientSnapshot(): StoredCart {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    raw = null;
  }
  if (raw === snapshotRaw) return snapshot;
  snapshotRaw = raw;
  snapshot = decode(raw);
  return snapshot;
}

function getServerSnapshot(): StoredCart {
  return EMPTY;
}

function subscribe(onStoreChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) onStoreChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CART_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CART_EVENT, onStoreChange);
  };
}

function persist(next: StoredCart) {
  const clean = sanitize(next.lines);
  const stored: StoredCart = clean.length === 0 ? EMPTY : { v: 1, lines: clean };
  const raw = JSON.stringify(stored);
  snapshot = stored;
  snapshotRaw = raw;
  try {
    localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // Keep the in-memory cart if storage is blocked.
  }
  window.dispatchEvent(new Event(CART_EVENT));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const stored = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const [open, setOpen] = useState(false);

  const add = useCallback((sku: string, quantity = 1) => {
    if (!getProductBySku(sku)) return;
    const current = getClientSnapshot();
    const addQty = Math.min(MAX_QTY, Math.max(1, Math.floor(quantity)));
    const existing = current.lines.find((line) => line.sku === sku);
    const lines = existing
      ? current.lines.map((line) =>
          line.sku === sku ? { sku, quantity: Math.min(MAX_QTY, line.quantity + addQty) } : line,
        )
      : [...current.lines, { sku, quantity: addQty }];
    persist({ v: 1, lines });
    setOpen(true);
  }, []);

  const setQty = useCallback((sku: string, quantity: number) => {
    const current = getClientSnapshot();
    const nextQty = Math.floor(quantity);
    const lines =
      nextQty < 1
        ? current.lines.filter((line) => line.sku !== sku)
        : current.lines.map((line) =>
            line.sku === sku ? { sku, quantity: Math.min(MAX_QTY, nextQty) } : line,
          );
    persist({ v: 1, lines });
  }, []);

  const remove = useCallback((sku: string) => {
    const current = getClientSnapshot();
    persist({ v: 1, lines: current.lines.filter((line) => line.sku !== sku) });
  }, []);

  const lines = useMemo<CartLine[]>(() => {
    return stored.lines.flatMap((line) => {
      const product = getProductBySku(line.sku);
      return product ? [{ product, quantity: line.quantity }] : [];
    });
  }, [stored]);

  const count = lines.reduce((total, line) => total + line.quantity, 0);
  const subtotalCents = lines.reduce((total, line) => total + line.product.priceCents * line.quantity, 0);

  const data = useMemo<CartData>(
    () => ({ lines, count, subtotalCents, add, setQty, remove }),
    [lines, count, subtotalCents, add, setQty, remove],
  );
  const ui = useMemo<CartUi>(() => ({ open, setOpen }), [open]);

  return (
    <CartDataContext.Provider value={data}>
      <CartUiContext.Provider value={ui}>{children}</CartUiContext.Provider>
    </CartDataContext.Provider>
  );
}

export function useCart() {
  const value = useContext(CartDataContext);
  if (!value) throw new Error("useCart must be used within CartProvider");
  return value;
}

export function useCartUi() {
  const value = useContext(CartUiContext);
  if (!value) throw new Error("useCartUi must be used within CartProvider");
  return value;
}
