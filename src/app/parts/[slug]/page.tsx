import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyBox } from "@/components/buy-box";
import { PartDiagram } from "@/components/diagrams";
import { SpecTable } from "@/components/spec-table";
import { getProductBySlug, getProducts } from "@/data/catalog";
import { brand } from "@/lib/brand";
import { formatMoney } from "@/lib/money";

export function generateStaticParams() {
  return getProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Part" };
  return {
    title: product.name,
    description: product.summary,
  };
}

export default async function PartPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <main id="main" className="mx-auto w-full max-w-[1180px] px-5 pt-8 pb-16">
      <Link href="/#catalog" className="font-mono text-[11px] tracking-[0.16em] text-dim uppercase hover:text-ink">
        Catalog
      </Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="border border-line">
            <PartDiagram id={product.diagram} sku={product.sku} title={product.name} />
          </div>
          <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-faint">
            Plate {product.sku} · schematic, not a photograph
          </p>
        </div>
        <div className="lg:col-span-5">
          <p className="font-mono text-[12px] tracking-[0.16em] text-copper-text">{product.sku}</p>
          <h1 className="mt-2 font-display text-[clamp(2.4rem,4vw,3.5rem)] leading-[0.92] font-medium text-balance">
            {product.name}
          </h1>
          <p className="mt-4 text-[15px] leading-7 text-dim">{product.summary}</p>
          <p className="mt-6 font-display text-5xl leading-none tabular-nums">{formatMoney(product.priceCents)}</p>
          <p className="mt-2 font-mono text-[11px] tracking-[0.12em] text-faint uppercase">
            {product.area} · {product.material}
          </p>
          <BuyBox sku={product.sku} name={product.name} />
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <SpecTable
          title="Fitment"
          rows={[
            ["Chassis", product.chassis],
            ["Years", product.years],
            ["Phase", product.phase],
            ["Hand", product.handedness],
            ["Category", product.category],
            ["Notes", product.fitment],
          ]}
        />
        <SpecTable
          title="Material"
          rows={[
            ["Polymer", product.material],
            ["Thermal", product.thermalNote],
            ["UV", product.uvNote],
            ["Process", `${brand.process} on ${brand.printer}`],
            ["Bed", product.x2dFit],
          ]}
        />
      </div>

      <section className="mt-6 border border-line px-5 py-5" aria-labelledby="production-heading">
        <h2 id="production-heading" className="font-mono text-[11px] tracking-[0.16em] text-faint uppercase">
          Production
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-7 text-ink">{product.productionNote}</p>
      </section>
    </main>
  );
}
