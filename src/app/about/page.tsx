import { AboutSection } from "@/components/AboutSection";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-cream">
      <AboutSection />

      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pb-20 sm:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-forest/10">
          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-gold-hover">
              01 · Origins
            </span>
            <h3 className="font-serif text-2xl text-forest font-normal">
              Built by Friends
            </h3>
            <p className="text-sm leading-relaxed text-ink/85">
              What began as weekend espresso experiments and late-night recipe
              testing grew into Zavios — a neighborhood gathering place rooted
              in unhurried hospitality.
            </p>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-gold-hover">
              02 · Craft
            </span>
            <h3 className="font-serif text-2xl text-forest font-normal">
              Retro Charm, Modern Table
            </h3>
            <p className="text-sm leading-relaxed text-ink/85">
              Deep forest greens, warm brass lighting, and sunlit oak tables set
              the stage for classic café comfort elevated with seasonal
              ingredients.
            </p>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-gold-hover">
              03 · Community
            </span>
            <h3 className="font-serif text-2xl text-forest font-normal">
              A Space for Every Hour
            </h3>
            <p className="text-sm leading-relaxed text-ink/85">
              Whether you drop in for a quick morning cortado or linger over
              brunch and dinner with friends, our doors are always warm and open.
            </p>
          </div>
        </div>

        <div className="mt-14 bg-forest text-cream p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="font-serif text-2xl sm:text-3xl font-normal">
              Come Pull Up a Chair
            </h3>
            <p className="text-sm text-cream/80">
              Explore our seasonal menu or reserve a table for your next
              gathering.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold hover:bg-gold-hover text-forest font-semibold text-xs tracking-[0.16em] uppercase px-7 py-3.5 rounded-full transition-colors shrink-0 group"
          >
            <span>Plan Your Visit</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}

