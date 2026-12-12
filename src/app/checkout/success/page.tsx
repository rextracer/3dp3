import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Order received",
  description: "Stripe Checkout completed.",
};

export default function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  return (
    <main id="main" className="mx-auto flex w-full max-w-[720px] flex-1 flex-col px-5 py-16">
      <p className="font-mono text-[11px] tracking-[0.18em] text-copper-text uppercase">Paid · test mode</p>
      <h1 className="mt-3 font-display text-6xl leading-[0.9]">Order received.</h1>
      <p className="mt-5 max-w-lg text-[15px] leading-7 text-dim">
        Stripe Checkout completed. The receipt comes from Stripe. Parts are printed to order after the session shows
        as paid. A live charge only happens if this server was explicitly allowed to use a live key.
      </p>
      <div className="mt-8">
        <Suspense fallback={<p className="font-mono text-sm text-dim">Reading the session…</p>}>
          <SessionRef searchParams={searchParams} />
        </Suspense>
      </div>
      <Link
        href="/"
        className="mt-8 inline-flex w-fit bg-ink px-4 py-3 font-display text-2xl tracking-[0.06em] text-canvas uppercase"
      >
        Return to catalog
      </Link>
    </main>
  );
}

async function SessionRef({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.session_id) ? params.session_id[0] : params.session_id;
  const sessionId = raw && /^cs_[A-Za-z0-9_]+$/.test(raw) && raw.length < 256 ? raw : null;

  if (!sessionId) {
    return (
      <p className="font-mono text-sm text-dim">
        No session id on this return. The Stripe dashboard is the record of payment.
      </p>
    );
  }

  return (
    <dl className="border border-line">
      <div className="grid gap-2 px-4 py-3 sm:grid-cols-[8rem_1fr]">
        <dt className="font-mono text-[11px] tracking-[0.14em] text-faint">Session</dt>
        <dd className="font-mono text-sm break-all text-ink">{sessionId}</dd>
      </div>
    </dl>
  );
}
