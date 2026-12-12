export const SETUP_CODES = [
  "STRIPE_NOT_CONFIGURED",
  "LIVE_KEY_REFUSED",
  "STRIPE_KEY_INVALID",
  "STRIPE_AUTH_FAILED",
  "INVALID_SITE_URL",
] as const;

export type SetupCode = (typeof SETUP_CODES)[number];

export type CheckoutFailureCode = SetupCode | "INVALID_JSON" | "INVALID_CART" | "STRIPE_ERROR";

export type CheckoutResponse =
  | { ok: true; url: string }
  | { ok: false; code: CheckoutFailureCode; message: string };

export function isSetupCode(code: string): code is SetupCode {
  return (SETUP_CODES as readonly string[]).includes(code);
}

export function inspectStripeKey(
  secret: string | undefined,
  allowLive: string | undefined,
):
  | { ok: true; secret: string }
  | {
      ok: false;
      status: number;
      code: "STRIPE_NOT_CONFIGURED" | "LIVE_KEY_REFUSED" | "STRIPE_KEY_INVALID";
      message: string;
    } {
  const key = secret?.trim() ?? "";
  if (!key) {
    return {
      ok: false,
      status: 200,
      code: "STRIPE_NOT_CONFIGURED",
      message:
        "STRIPE_SECRET_KEY is not set. Add a test key (sk_test_…) and NEXT_PUBLIC_SITE_URL, then restart the server. See .env.example.",
    };
  }

  if (key.includes("_live_") && allowLive !== "true") {
    return {
      ok: false,
      status: 403,
      code: "LIVE_KEY_REFUSED",
      message:
        "Refusing a live Stripe secret key. Use an sk_test_ key, or set ALLOW_LIVE_STRIPE=true only when a live charge is intentional.",
    };
  }

  if (!key.startsWith("sk_") && !key.startsWith("rk_")) {
    return {
      ok: false,
      status: 400,
      code: "STRIPE_KEY_INVALID",
      message:
        "STRIPE_SECRET_KEY must be a Stripe secret key (sk_test_…). Publishable keys (pk_…) cannot create a Checkout Session.",
    };
  }

  return { ok: true, secret: key };
}

export function siteOrigin(
  raw: string | undefined,
): { ok: true; origin: string } | { ok: false; message: string } {
  const value = raw?.trim() || "http://localhost:3000";
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return {
        ok: false,
        message: "NEXT_PUBLIC_SITE_URL must be an absolute http or https URL.",
      };
    }
    return { ok: true, origin: url.origin };
  } catch {
    return {
      ok: false,
      message: "NEXT_PUBLIC_SITE_URL must be an absolute http or https URL.",
    };
  }
}

export function redactSecrets(message: string) {
  return message.replace(/\b[sr]k_(?:live|test)_[A-Za-z0-9]+/g, "[redacted]");
}
