import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex w-full max-w-[720px] flex-1 flex-col px-5 py-16">
      <p className="font-mono text-[11px] tracking-[0.18em] text-faint">404</p>
      <h1 className="mt-3 font-display text-6xl leading-[0.9]">That part is not on this plate.</h1>
      <Link
        href="/"
        className="mt-8 inline-flex w-fit bg-ink px-4 py-3 font-display text-2xl tracking-[0.06em] text-canvas uppercase"
      >
        Catalog
      </Link>
    </main>
  );
}
