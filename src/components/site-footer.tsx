import { brand } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto grid max-w-[1180px] gap-6 px-5 py-8 md:grid-cols-[180px_1fr]">
        <p className="font-display text-3xl tracking-[0.12em]">{brand.wordmark}</p>
        <div className="max-w-xl">
          <p className="text-sm leading-6 text-dim">
            Printed interior parts for the {brand.application}, {brand.years}. These are reproductions, not OEM Nissan
            pieces. Confirm hand, phase, and the clip pattern on the car before you order.
          </p>
          <p className="mt-3 font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
            {brand.chassis} · {brand.phases} · {brand.materials}
          </p>
        </div>
      </div>
    </footer>
  );
}
