import Link from "next/link";
import { PartDiagram } from "@/components/diagrams";
import type { Product } from "@/data/catalog";
import { formatMoney } from "@/lib/money";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/parts/${product.slug}`}
      className="group flex h-full flex-col bg-canvas p-4 transition-colors duration-150 hover:bg-raised"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] tracking-[0.14em] text-dim transition-colors group-hover:text-copper-text">
          {product.sku}
        </span>
        <span className="font-mono text-[10px] tracking-[0.16em] text-faint">
          {String(product.rank).padStart(2, "0")}
        </span>
      </div>
      <div className="mt-3 border border-line">
        <PartDiagram id={product.diagram} sku={product.sku} title={product.name} />
      </div>
      <h2 className="mt-4 font-display text-[1.7rem] leading-[0.95] font-medium text-ink">{product.name}</h2>
      <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-faint uppercase">
        {product.area} · {product.material}
      </p>
      <p className="mt-auto pt-5 font-display text-[1.85rem] leading-none tabular-nums text-ink">
        {formatMoney(product.priceCents)}
      </p>
    </Link>
  );
}
