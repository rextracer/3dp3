import Link from "next/link";
import { CartButton } from "@/components/cart-button";
import { brand } from "@/lib/brand";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas">
      <div className="mx-auto flex h-14 max-w-[1180px] items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="font-display text-[1.85rem] leading-none font-semibold tracking-[0.12em] text-ink">
            {brand.wordmark}
          </span>
          <span className="hidden font-mono text-[10px] tracking-[0.2em] text-faint sm:inline">Parts</span>
        </Link>
        <p className="hidden font-mono text-[11px] tracking-[0.18em] text-dim md:block">
          {brand.chassis} / 240SX
        </p>
        <CartButton />
      </div>
    </header>
  );
}

export function ChassisStrip() {
  const items = [
    `Chassis ${brand.chassis}`,
    brand.years,
    brand.phases,
    brand.hands,
    brand.process,
    brand.printer,
  ];

  return (
    <div className="border-b border-line">
      <ul className="mx-auto flex max-w-[1180px] flex-wrap gap-x-6 gap-y-1 px-5 py-2">
        {items.map((item) => (
          <li key={item} className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
