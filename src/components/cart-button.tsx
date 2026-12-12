"use client";

import { useCart, useCartUi } from "@/components/cart-provider";

export function CartButton() {
  const { count } = useCart();
  const { open, setOpen } = useCartUi();
  const label = count === 1 ? "Open cart, 1 part" : `Open cart, ${count} parts`;

  return (
    <button
      type="button"
      aria-label={label}
      aria-expanded={open}
      aria-controls="cart-title"
      onClick={() => setOpen(true)}
      className="flex items-baseline gap-2 font-mono text-[12px] tracking-[0.16em] text-ink hover:text-copper-text"
    >
      <span>Cart</span>
      <span className="tabular-nums text-dim">{String(count).padStart(2, "0")}</span>
    </button>
  );
}

export function OpenCartButton({ children, className }: { children: string; className?: string }) {
  const { setOpen } = useCartUi();
  return (
    <button type="button" className={className} onClick={() => setOpen(true)}>
      {children}
    </button>
  );
}
