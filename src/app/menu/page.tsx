import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function MenuPage() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="max-w-3xl mx-auto px-6 sm:px-10 text-center space-y-6">
        <div className="inline-flex items-center gap-4">
          <span className="text-xs font-semibold tracking-[0.22em] uppercase text-forest">
            Zavios Resto Café
          </span>
          <span className="w-12 h-[1.5px] bg-gold" />
        </div>

        <h1 className="saol-heading text-3xl sm:text-5xl text-forest">
          Our Menu Is Coming Soon
        </h1>

        <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed max-w-md mx-auto">
          We are curating our seasonal coffee, fresh bakery, and resto café
          offerings. Visit us in Kasaragod or get in touch for today&apos;s
          specials.
        </p>

        <div className="pt-2 flex items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-white border border-forest text-forest hover:bg-forest hover:text-white font-medium text-[10px] tracking-[0.16em] uppercase px-4 py-2 rounded-sm transition-colors group"
          >
            <span>Return Home</span>
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
