import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="max-w-3xl mx-auto px-6 text-center space-y-6">
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-forest">
          404 · Page Not Found
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-forest font-normal">
          This Table Is Empty
        </h1>
        <p className="text-base text-ink/85 max-w-md mx-auto">
          The page you are looking for may have moved. Let&apos;s bring you
          back to the warmth of Zavios Resto Café.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 bg-white border border-forest text-forest hover:bg-forest hover:text-white font-medium text-[11px] tracking-[0.16em] uppercase px-5 py-2.5 rounded-sm transition-colors group"
          >
            <span>Return Home</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

