"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { PartDiagram } from "@/components/diagrams";
import { useCart, useCartUi } from "@/components/cart-provider";
import { isSetupCode, type CheckoutResponse } from "@/lib/checkout";
import { formatMoney } from "@/lib/money";

export function CartDrawer() {
  const { lines, count, subtotalCents, setQty, remove } = useCart();
  const { open, setOpen } = useCartUi();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [pending, startTransition] = useTransition();
  const [failure, setFailure] = useState<Extract<CheckoutResponse, { ok: false }> | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function checkout() {
    setFailure(null);
    startTransition(async () => {
      try {
        const response = await fetch("/api/checkout", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            items: lines.map((line) => ({ sku: line.product.sku, quantity: line.quantity })),
          }),
        });
        const data = (await response.json()) as CheckoutResponse;
        if (data.ok) {
          window.location.assign(data.url);
          return;
        }
        setFailure(data);
      } catch {
        setFailure({
          ok: false,
          code: "STRIPE_ERROR",
          message: "The browser could not reach checkout.",
        });
      }
    });
  }

  const setup = failure && isSetupCode(failure.code) ? failure : null;
  const inlineError = failure && !setup ? failure.message : null;

  return (
    <dialog
      ref={dialogRef}
      className="cart-dialog"
      aria-labelledby="cart-title"
      onClose={() => setOpen(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      <div className="ml-auto flex h-full w-full max-w-[440px] flex-col border-l border-line bg-canvas">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 id="cart-title" className="font-display text-3xl leading-none tracking-wide">
            Cart
          </h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="font-mono text-[11px] tracking-[0.16em] text-dim hover:text-ink"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <p className="font-mono text-sm text-dim">The cart is empty. Parts stay in the catalog.</p>
          ) : (
            <ul className="divide-y divide-line">
              {lines.map((line) => (
                <li key={line.product.sku} className="grid grid-cols-[72px_1fr] gap-3 py-4">
                  <div className="border border-line" aria-hidden="true">
                    <PartDiagram id={line.product.diagram} sku={line.product.sku} title={line.product.name} />
                  </div>
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[11px] tracking-[0.12em] text-copper-text">{line.product.sku}</p>
                        <Link
                          href={`/parts/${line.product.slug}`}
                          onClick={() => setOpen(false)}
                          className="mt-1 block font-display text-2xl leading-none text-ink hover:text-copper-text"
                        >
                          {line.product.name}
                        </Link>
                        <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-faint uppercase">
                          {line.product.material}
                        </p>
                      </div>
                      <p className="font-mono text-sm tabular-nums text-ink">
                        {formatMoney(line.product.priceCents * line.quantity)}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-line">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${line.product.name}`}
                          className="px-2 py-1 font-mono text-sm text-ink hover:bg-raised"
                          onClick={() => setQty(line.product.sku, line.quantity - 1)}
                        >
                          −
                        </button>
                        <span className="min-w-8 text-center font-mono text-sm tabular-nums">{line.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${line.product.name}`}
                          className="px-2 py-1 font-mono text-sm text-ink hover:bg-raised"
                          onClick={() => setQty(line.product.sku, line.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(line.product.sku)}
                        className="font-mono text-[11px] tracking-[0.14em] text-faint hover:text-ink"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-line px-5 py-4">
          <div className="flex items-baseline justify-between">
            <p className="font-mono text-[11px] tracking-[0.16em] text-faint">
              Subtotal · {count} {count === 1 ? "part" : "parts"}
            </p>
            <p className="font-display text-4xl leading-none tabular-nums">{formatMoney(subtotalCents)}</p>
          </div>
          <p className="mt-2 font-mono text-[11px] text-faint">Shipping address is collected at checkout.</p>

          {setup ? (
            <div className="mt-4 border border-copper/70 bg-raised px-4 py-3" role="status">
              <p className="font-mono text-[11px] tracking-[0.16em] text-copper-text">Checkout · test mode</p>
              <p className="mt-2 text-sm leading-6 text-ink">{setup.message}</p>
              <p className="mt-3 font-mono text-[11px] leading-5 text-dim">
                STRIPE_SECRET_KEY=sk_test_…
                <br />
                NEXT_PUBLIC_SITE_URL
                <br />
                See .env.example. Nothing was charged.
              </p>
            </div>
          ) : null}

          {inlineError ? (
            <p className="mt-3 font-mono text-[12px] text-copper-text" role="alert">
              {inlineError}
            </p>
          ) : null}

          <button
            type="button"
            onClick={checkout}
            disabled={lines.length === 0 || pending}
            className="mt-4 w-full bg-copper px-4 py-3 font-display text-2xl tracking-[0.08em] text-copper-ink uppercase transition-colors hover:bg-copper-hot disabled:cursor-not-allowed disabled:opacity-40"
          >
            {pending ? "Starting checkout" : "Checkout"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
