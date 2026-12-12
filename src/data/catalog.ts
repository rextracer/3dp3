import rawCatalog from "./products.json";

export const AREAS = [
  "Dash & Vents",
  "Center Console",
  "Steering & Cluster",
  "Doors & Windows",
  "Clips & Small Hardware",
] as const;

export const MATERIALS = ["ASA", "PETG-CF"] as const;

export const DIAGRAMS = [
  "steering-shroud",
  "cup-holder",
  "fuse-cover",
  "climate-bezel",
  "phone-holder",
  "window-bezel",
  "blank-covers",
  "gauge-pod",
  "shifter-bezel",
  "radio-delete",
] as const;

export type Area = (typeof AREAS)[number];
export type Material = (typeof MATERIALS)[number];
export type DiagramId = (typeof DIAGRAMS)[number];

/** Flat CSV row. Keys match the master-sheet header. */
export type CatalogRecord = {
  sku: string;
  slug: string;
  rank: number;
  name: string;
  summary: string;
  category: string;
  area: Area;
  fitment: string;
  years: string;
  chassis: string;
  handedness: string;
  phase: string;
  price_cents: number;
  price_low_cents: number;
  price_high_cents: number;
  currency: "usd";
  material: Material;
  thermal_note: string;
  uv_note: string;
  x2d_fit: string;
  production_note: string;
  priority_score: number;
  diagram: DiagramId;
};

export type Product = {
  sku: string;
  slug: string;
  rank: number;
  name: string;
  summary: string;
  category: string;
  area: Area;
  fitment: string;
  years: string;
  chassis: string;
  handedness: string;
  phase: string;
  priceCents: number;
  priceLowCents: number;
  priceHighCents: number;
  currency: "usd";
  material: Material;
  thermalNote: string;
  uvNote: string;
  x2dFit: string;
  productionNote: string;
  priorityScore: number;
  diagram: DiagramId;
};

const SKU_PATTERN = /^S14-[A-Z]{2,4}-\d{2}$/;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isArea(value: string): value is Area {
  return (AREAS as readonly string[]).includes(value);
}

function isMaterial(value: string): value is Material {
  return (MATERIALS as readonly string[]).includes(value);
}

function isDiagram(value: string): value is DiagramId {
  return (DIAGRAMS as readonly string[]).includes(value);
}

function requireString(row: Record<string, unknown>, key: string, label: string, errors: string[]) {
  const value = row[key];
  if (typeof value !== "string" || value.trim().length === 0) {
    errors.push(`${label}: ${key} must be a non-empty string`);
    return "";
  }
  return value.trim();
}

function requireInt(row: Record<string, unknown>, key: string, label: string, errors: string[]) {
  const value = row[key];
  if (typeof value !== "number" || !Number.isInteger(value)) {
    errors.push(`${label}: ${key} must be an integer`);
    return 0;
  }
  return value;
}

function loadCatalog(input: unknown): Product[] {
  const errors: string[] = [];
  if (!isRecord(input) || !Array.isArray(input.products)) {
    throw new Error("Invalid product catalog: root.products must be an array");
  }

  const products: Product[] = [];
  const skus = new Set<string>();
  const slugs = new Set<string>();

  for (const entry of input.products) {
    if (!isRecord(entry)) {
      errors.push("A product row is not an object");
      continue;
    }

    const sku = requireString(entry, "sku", "row", errors);
    const label = sku || "row";
    const slug = requireString(entry, "slug", label, errors);
    const name = requireString(entry, "name", label, errors);
    const summary = requireString(entry, "summary", label, errors);
    const category = requireString(entry, "category", label, errors);
    const areaRaw = requireString(entry, "area", label, errors);
    const fitment = requireString(entry, "fitment", label, errors);
    const years = requireString(entry, "years", label, errors);
    const chassis = requireString(entry, "chassis", label, errors);
    const handedness = requireString(entry, "handedness", label, errors);
    const phase = requireString(entry, "phase", label, errors);
    const materialRaw = requireString(entry, "material", label, errors);
    const thermalNote = requireString(entry, "thermal_note", label, errors);
    const uvNote = requireString(entry, "uv_note", label, errors);
    const x2dFit = requireString(entry, "x2d_fit", label, errors);
    const productionNote = requireString(entry, "production_note", label, errors);
    const diagramRaw = requireString(entry, "diagram", label, errors);
    const currency = requireString(entry, "currency", label, errors);
    const rank = requireInt(entry, "rank", label, errors);
    const priceCents = requireInt(entry, "price_cents", label, errors);
    const priceLowCents = requireInt(entry, "price_low_cents", label, errors);
    const priceHighCents = requireInt(entry, "price_high_cents", label, errors);
    const priority = entry.priority_score;

    if (sku && !SKU_PATTERN.test(sku)) errors.push(`${label}: sku must look like S14-STR-01`);
    if (slug && !SLUG_PATTERN.test(slug)) errors.push(`${label}: slug must be lowercase kebab-case`);
    if (sku && skus.has(sku)) errors.push(`${label}: duplicate sku`);
    if (slug && slugs.has(slug)) errors.push(`${label}: duplicate slug`);
    if (sku) skus.add(sku);
    if (slug) slugs.add(slug);

    if (areaRaw && !isArea(areaRaw)) errors.push(`${label}: unknown area "${areaRaw}"`);
    if (materialRaw && !isMaterial(materialRaw)) errors.push(`${label}: unknown material "${materialRaw}"`);
    if (diagramRaw && !isDiagram(diagramRaw)) errors.push(`${label}: unknown diagram "${diagramRaw}"`);
    if (currency && currency !== "usd") errors.push(`${label}: currency must be usd`);
    if (typeof priority !== "number" || Number.isNaN(priority)) {
      errors.push(`${label}: priority_score must be a number`);
    }
    if (priceLowCents > priceHighCents) errors.push(`${label}: price_low_cents is above price_high_cents`);
    if (priceCents < priceLowCents || priceCents > priceHighCents) {
      errors.push(`${label}: price_cents ${priceCents} is outside ${priceLowCents}–${priceHighCents}`);
    }

    if (!isArea(areaRaw) || !isMaterial(materialRaw) || !isDiagram(diagramRaw)) continue;

    products.push({
      sku,
      slug,
      rank,
      name,
      summary,
      category,
      area: areaRaw,
      fitment,
      years,
      chassis,
      handedness,
      phase,
      priceCents,
      priceLowCents,
      priceHighCents,
      currency: "usd",
      material: materialRaw,
      thermalNote,
      uvNote,
      x2dFit,
      productionNote,
      priorityScore: typeof priority === "number" ? priority : 0,
      diagram: diagramRaw,
    });
  }

  if (products.length !== 10) {
    errors.push(`Expected 10 products, found ${products.length} valid rows`);
  }

  if (errors.length > 0) {
    throw new Error(`Invalid product catalog:\n${errors.join("\n")}`);
  }

  products.sort((a, b) => a.rank - b.rank);
  return products;
}

const products = loadCatalog(rawCatalog);
const bySku = new Map(products.map((product) => [product.sku, product]));
const bySlug = new Map(products.map((product) => [product.slug, product]));

export function getProducts(): readonly Product[] {
  return products;
}

export function getProductBySku(sku: string): Product | undefined {
  return bySku.get(sku);
}

export function getProductBySlug(slug: string): Product | undefined {
  return bySlug.get(slug);
}
