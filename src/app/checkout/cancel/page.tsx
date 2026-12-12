import type { Metadata } from "next";
import Link from "next/link";
import { OpenCartButton } from "@/components/cart-button";

export const metadata: Metadata = {
  title: "Checkout cancelled",
  description: "No charge was made.",
};

export default function CancelPage() {
  return (
    <main id="main" className="mx-auto flex w-full max-w-[720px] flex-1 flex-col px-5 py-16">
      <p className="font-mono text-[11px] tracking-[0.18em] text-faint uppercase">Checkout</p>
      <h1 className="mt-3 font-display text-6xl leading-[0.9]">No charge was made.</h1>
      <p className="mt-5 max-w-lg text-[15px] leading-7 text-dim">
        Stripe Checkout was cancelled. The parts are still in the cart on this browser.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex bg-ink px-4 py-3 font-display text-2xl tracking-[0.06em] text-canvas uppercase"
        >
          Return to catalog
        </Link>
        <OpenCartButton className="border border-line px-4 py-3 font-display text-2xl tracking-[0.06em] text-ink uppercase hover:border-dim">
          Open cart
        </OpenCartButton>
      </div>
    </main>
  );
}
