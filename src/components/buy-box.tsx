"use client";

import { useState } from "react";
import { useCart } from "@/components/cart-provider";

const MAX_QTY = 10;

export function BuyBox({ sku, name }: { sku: string; name: string }) {
  const { add, lines } = useCart();
  const [qty, setQty] = useState(1);
  const inCart = lines.find((line) => line.product.sku === sku);

  function update(next: number) {
    if (!Number.isFinite(next)) return;
    setQty(Math.min(MAX_QTY, Math.max(1, Math.floor(next))));
  }

  return (
    <form
      className="mt-6 border border-line p-4"
      onSubmit={(event) => {
        event.preventDefault();
        add(sku, qty);
      }}
    >
      <div className="flex items-center justify-between gap-4">
        <label htmlFor="qty" className="font-mono text-[11px] tracking-[0.16em] text-faint uppercase">
          Quantity
        </label>
        <div className="flex items-center border border-line">
          <button
            type="button"
            aria-label={`Decrease quantity of ${name}`}
            className="px-3 py-2 font-mono text-ink hover:bg-raised"
            onClick={() => update(qty - 1)}
          >
            −
          </button>
          <input
            id="qty"
            value={qty}
            inputMode="numeric"
            onChange={(event) => update(Number(event.target.value))}
            className="w-12 bg-transparent text-center font-mono text-sm tabular-nums text-ink outline-none"
          />
          <button
            type="button"
            aria-label={`Increase quantity of ${name}`}
            className="px-3 py-2 font-mono text-ink hover:bg-raised"
            onClick={() => update(qty + 1)}
          >
            +
          </button>
        </div>
      </div>
      <button
        type="submit"
        className="mt-4 w-full bg-copper px-4 py-3 font-display text-2xl tracking-[0.08em] text-copper-ink uppercase hover:bg-copper-hot"
      >
        {inCart ? "Add another" : "Add to cart"}
      </button>
      {inCart ? (
        <p className="mt-3 font-mono text-[11px] tracking-[0.12em] text-dim">
          {inCart.quantity} in the cart
        </p>
      ) : (
        <p className="mt-3 font-mono text-[11px] text-faint">Printed to order. Price is the part, not shipping.</p>
      )}
    </form>
  );
}
