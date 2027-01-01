import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutSection() {
  return (
    <section className="relative bg-cream overflow-hidden py-16 sm:py-24 lg:py-28">
      {/* Left Deep Forest Green Architectural Block (matches Figma reference) */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute left-0 top-8 bottom-8 w-[24%] lg:w-[22%] bg-forest"
      />

      {/* Subtle Botanical Coffee Branch Line Art (bottom-right) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 220"
        fill="none"
        className="pointer-events-none absolute right-0 bottom-0 w-56 sm:w-72 h-auto text-[#C9B391]/40"
      >
        <path
          d="M175 215C180 165 200 120 245 70"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M192 162C155 152 128 162 108 186C136 196 168 188 192 162Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M204 128C170 108 142 110 118 128C144 146 176 146 204 128Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M220 96C228 62 214 36 190 20C180 50 192 78 220 96Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M205 148C228 148 248 160 258 178C236 184 216 174 205 148Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="195" cy="145" r="7" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="210" cy="116" r="6.5" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="184" cy="120" r="5.5" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Mobile Eyebrow above image */}
        <div className="flex md:hidden items-center gap-4 mb-6">
          <span className="text-xs font-semibold tracking-[0.22em] uppercase text-forest">
            About Us
          </span>
          <span className="w-14 h-[1.5px] bg-gold" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Framed Interior Photograph */}
          <div className="md:col-span-6">
            <div className="relative bg-forest md:bg-transparent p-4 sm:p-6 md:p-0">
              <div className="bg-white p-2 sm:p-2.5 shadow-xl">
                <img
                  src="/images/about-interior.jpg"
                  alt="Inside Zavios Resto Café with warm brass pendant lights, oak tables, and forest green seating"
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Editorial Copy */}
          <div className="md:col-span-6 space-y-6 lg:pl-4">
            <div className="hidden md:flex items-center gap-4">
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-forest">
                About Us
              </span>
              <span className="w-14 h-[1.5px] bg-gold" />
            </div>

            <h2 className="saol-heading text-3xl sm:text-4xl lg:text-[2.95rem] leading-[1.12] text-forest">
              The Story
              <br />
              Behind Zavios
            </h2>

            <div className="space-y-3.5 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed max-w-lg">
              <p>
                ZAVIOS Resto Café was created by friends with a shared love for
                good food, great coffee, and meaningful conversations. We blend
                retro charm with a modern café experience to offer a warm,
                welcoming space for everyone. Our passion is to bring people
                together through memorable dining experiences and authentic
                flavours.
              </p>
              <p>
                Every dish is thoughtfully prepared using quality ingredients
                and fresh produce. From delicious meals to refreshing beverages,
                we offer something special for every taste. Our menu brings
                together classic favourites and contemporary creations. We
                believe that great food tastes even better when shared with good
                company.
              </p>
              <p>
                Our carefully designed interiors create a cosy and relaxing
                atmosphere. Every corner reflects our love for creativity,
                comfort, and hospitality. Whether you&apos;re meeting friends,
                spending time with family, or enjoying a peaceful coffee break,
                ZAVIOS is the perfect place to create beautiful moments.
              </p>
              <p className="font-medium text-forest tracking-[0.04em] pt-1">
                Good Food. Great Coffee. Brighter Moods.
              </p>
            </div>

            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-white border border-forest text-forest hover:bg-forest hover:text-white font-medium text-[10px] tracking-[0.16em] uppercase px-4 py-2 rounded-sm transition-colors duration-200 group"
              >
                <span>Our Story</span>
                <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
