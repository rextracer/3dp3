import Stripe from "stripe";
import { getProductBySku } from "@/data/catalog";
import { inspectStripeKey, redactSecrets, siteOrigin, type CheckoutResponse } from "@/lib/checkout";

const ALLOWED_COUNTRIES = [
  "US",
  "CA",
  "GB",
  "AU",
  "NZ",
  "JP",
  "DE",
  "FR",
  "NL",
  "SE",
] as const satisfies ReadonlyArray<Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry>;

const MAX_LINES = 20;
const MAX_QTY = 10;

function json(status: number, body: CheckoutResponse) {
  return Response.json(body, { status });
}

type RequestedLine = { sku: string; quantity: number };

function parseItems(body: unknown): RequestedLine[] | null {
  if (!body || typeof body !== "object") return null;
  const items = (body as { items?: unknown }).items;
  if (!Array.isArray(items) || items.length === 0 || items.length > MAX_LINES) return null;

  const parsed: RequestedLine[] = [];
  for (const item of items) {
    if (!item || typeof item !== "object") return null;
    const sku = (item as { sku?: unknown }).sku;
    const quantity = (item as { quantity?: unknown }).quantity;
    if (typeof sku !== "string" || !/^[A-Z0-9-]+$/.test(sku)) return null;
    if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QTY) {
      return null;
    }
    parsed.push({ sku, quantity });
  }
  return parsed;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, { ok: false, code: "INVALID_JSON", message: "Request body must be JSON." });
  }

  const items = parseItems(body);
  if (!items) {
    return json(400, {
      ok: false,
      code: "INVALID_CART",
      message: "Send items as { sku, quantity } with a quantity from 1 to 10.",
    });
  }

  const merged = new Map<string, number>();
  for (const item of items) {
    const product = getProductBySku(item.sku);
    if (!product) {
      return json(400, { ok: false, code: "INVALID_CART", message: `Unknown part ${item.sku}.` });
    }
    merged.set(item.sku, Math.min(MAX_QTY, (merged.get(item.sku) ?? 0) + item.quantity));
  }

  const key = inspectStripeKey(process.env.STRIPE_SECRET_KEY, process.env.ALLOW_LIVE_STRIPE);
  if (!key.ok) {
    return json(key.status, { ok: false, code: key.code, message: key.message });
  }

  const origin = siteOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  if (!origin.ok) {
    return json(500, { ok: false, code: "INVALID_SITE_URL", message: origin.message });
  }

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [...merged.entries()].map(([sku, quantity]) => {
    const product = getProductBySku(sku);
    if (!product) {
      throw new Error(`Catalog lost ${sku} after validation`);
    }
    return {
      quantity,
      price_data: {
        currency: product.currency,
        unit_amount: product.priceCents,
        product_data: {
          name: product.name,
          description: `${product.sku} · ${product.material} · ${product.area}`,
          metadata: { sku: product.sku, material: product.material },
        },
      },
    };
  });

  try {
    const stripe = new Stripe(key.secret);
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      shipping_address_collection: { allowed_countries: [...ALLOWED_COUNTRIES] },
      success_url: `${origin.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin.origin}/checkout/cancel`,
      metadata: {
        skus: [...merged.keys()].join(","),
      },
    });

    if (!session.url) {
      return json(502, { ok: false, code: "STRIPE_ERROR", message: "Stripe did not return a checkout URL." });
    }

    return json(200, { ok: true, url: session.url });
  } catch (error) {
    if (error instanceof Stripe.errors.StripeError) {
      console.error("stripe_checkout_error", error.type, error.code ?? "");
      if (error.type === "StripeAuthenticationError") {
        return json(401, {
          ok: false,
          code: "STRIPE_AUTH_FAILED",
          message: "Stripe rejected the secret key. Check that STRIPE_SECRET_KEY is an active sk_test_… key.",
        });
      }
      return json(502, { ok: false, code: "STRIPE_ERROR", message: redactSecrets(error.message) });
    }
    console.error("checkout_failed", error instanceof Error ? error.name : "unknown");
    return json(500, {
      ok: false,
      code: "STRIPE_ERROR",
      message: "Checkout failed before a session was created.",
    });
  }
}
