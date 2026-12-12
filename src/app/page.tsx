import { CatalogBrowser } from "@/components/catalog-browser";
import { Hero } from "@/components/hero";
import { getProducts } from "@/data/catalog";

export default function HomePage() {
  const products = getProducts().map((product) => ({ ...product }));

  return (
    <main id="main">
      <Hero />
      <CatalogBrowser products={products} />
    </main>
  );
}
