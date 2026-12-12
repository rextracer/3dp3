"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { AREAS, MATERIALS, type Area, type Material, type Product } from "@/data/catalog";
import { cx } from "@/lib/cx";

type AreaFilter = "all" | Area;
type MaterialFilter = "all" | Material;

export function CatalogBrowser({ products }: { products: Product[] }) {
  const [area, setArea] = useState<AreaFilter>("all");
  const [material, setMaterial] = useState<MaterialFilter>("all");
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) => {
      if (area !== "all" && product.area !== area) return false;
      if (material !== "all" && product.material !== material) return false;
      if (!needle) return true;
      const haystack = [product.name, product.sku, product.area, product.material, product.fitment, product.summary]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [products, area, material, query]);

  const filtered = area !== "all" || material !== "all" || query.trim().length > 0;

  return (
    <section id="catalog" aria-labelledby="catalog-heading" className="mx-auto w-full max-w-[1180px] px-5 pb-16">
      <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
        <h2 id="catalog-heading" className="font-display text-4xl leading-none tracking-wide">
          Catalog
        </h2>
        <p className="font-mono text-[11px] tracking-[0.16em] text-faint tabular-nums">
          {String(shown.length).padStart(2, "0")} / {String(products.length).padStart(2, "0")}
        </p>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_240px] lg:items-end">
        <div className="space-y-4">
          <fieldset>
            <legend className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">Area</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              <FilterButton pressed={area === "all"} onClick={() => setArea("all")}>
                All
              </FilterButton>
              {AREAS.map((item) => (
                <FilterButton key={item} pressed={area === item} onClick={() => setArea(item)}>
                  {item}
                </FilterButton>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">Material</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              <FilterButton pressed={material === "all"} onClick={() => setMaterial("all")}>
                All
              </FilterButton>
              {MATERIALS.map((item) => (
                <FilterButton key={item} pressed={material === item} onClick={() => setMaterial(item)}>
                  {item}
                </FilterButton>
              ))}
            </div>
          </fieldset>
        </div>
        <div>
          <label htmlFor="part-search" className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
            Search
          </label>
          <input
            id="part-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="SKU, part, fitment"
            autoComplete="off"
            className="mt-2 w-full border border-line bg-canvas px-3 py-2 font-mono text-sm text-ink placeholder:text-faint"
          />
        </div>
      </div>

      {shown.length === 0 ? (
        <div className="mt-8 border border-line px-5 py-10">
          <p className="font-display text-3xl">No parts on this filter.</p>
          {filtered ? (
            <button
              type="button"
              className="mt-4 font-mono text-[11px] tracking-[0.16em] text-copper-text uppercase"
              onClick={() => {
                setArea("all");
                setMaterial("all");
                setQuery("");
              }}
            >
              Clear filters
            </button>
          ) : null}
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((product) => (
            <ProductCard key={product.sku} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

function FilterButton({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cx(
        "border px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] uppercase transition-colors",
        pressed ? "border-ink bg-ink text-canvas" : "border-line text-dim hover:border-dim hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}
