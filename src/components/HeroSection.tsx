import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="relative lg:min-h-[620px] xl:min-h-[680px] flex flex-col lg:flex-row lg:items-center">
        {/* Desktop Right-side Hero Photograph (no fog overlay, soft edge mask into white) */}
        <div
          className="hidden lg:block absolute inset-y-0 right-0 w-[58%] xl:w-[56%]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 18%, black 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 18%, black 100%)",
          }}
        >
          <img
            src="/images/hero-coffee.jpg"
            alt="Zavios Resto Café artisan latte art in a forest green ceramic cup with roasted coffee beans"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-16 pt-10 pb-6 sm:pt-14 sm:pb-8 lg:py-24">
          <div className="max-w-xl space-y-5 sm:space-y-6">
            <h1 className="saol-heading text-[1.85rem] sm:text-4xl lg:text-[3.15rem] leading-[1.04] tracking-[0.04em] text-forest uppercase">
              Unforgettable
              <br />
              Dining
              <br />
              Experiences
            </h1>

            <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed max-w-md">
              A modern resto café where great food, artisan coffee, and warm
              company come together.
            </p>

            <div className="pt-1">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 bg-white border border-forest text-forest hover:bg-forest hover:text-white font-medium text-[10px] tracking-[0.16em] uppercase px-4 py-2 rounded-sm transition-colors duration-200 group"
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Full-Bleed Hero Image (no box, no border, seamless part of hero) */}
        <div
          className="lg:hidden w-full -mt-2"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 12%, black 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 12%, black 100%)",
          }}
        >
          <img
            src="/images/hero-coffee.jpg"
            alt="Zavios Resto Café artisan latte art in a forest green ceramic cup"
            className="w-full h-80 sm:h-[420px] object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
