import { HeroPlate } from "@/components/diagrams";
import { brand } from "@/lib/brand";

export function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-[1180px] gap-10 px-5 py-10 lg:grid-cols-12 lg:items-end lg:py-14">
      <div className="lg:col-span-6">
        <p className="font-mono text-[11px] tracking-[0.2em] text-copper-text uppercase">01 · S14 interior</p>
        <h1 className="mt-4 max-w-[14ch] font-display text-[clamp(3.1rem,7vw,5.4rem)] leading-[0.88] font-medium tracking-tight text-ink">
          Parts for a cabin they stopped molding.
        </h1>
        <p className="mt-6 max-w-[42ch] text-[15px] leading-7 text-dim">
          {brand.wordmark} prints reproduction and custom interior parts for the Nissan {brand.application},{" "}
          {brand.years}, {brand.phases}. ASA where the sun hits. PETG-CF where a small piece has to stay stiff.
        </p>
        <p className="mt-3 max-w-[42ch] text-[15px] leading-7 text-dim">
          Ten parts on this plate. Fitment is on each one. Measure the car.
        </p>
        <a
          href="#catalog"
          className="mt-8 inline-block font-mono text-[11px] tracking-[0.18em] text-ink uppercase underline decoration-copper decoration-2 underline-offset-[6px]"
        >
          View the plate
        </a>
      </div>
      <div className="lg:col-span-6">
        <div className="border border-line">
          <HeroPlate />
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[10px] tracking-[0.14em] text-faint uppercase">
          <li>Plate 01–10</li>
          <li>{brand.materials}</li>
          <li>Bed 256 mm</li>
        </ul>
      </div>
    </section>
  );
}
