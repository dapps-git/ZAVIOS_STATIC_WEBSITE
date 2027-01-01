import Link from "next/link";
import { MapPin, Clock, Phone, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-forest text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <Link href="/" className="inline-block" aria-label="Zavios Resto Café">
              <img
                src="/images/zavios-logo-cream.png"
                alt="Zavios Resto Café"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-xs sm:text-sm text-white/80 font-light leading-relaxed max-w-sm">
              A modern resto café where great food, artisan coffee, and warm
              company come together. Crafted daily with passion and hospitality.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="saol-heading text-lg text-white">Explore</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm font-light text-white/80">
              <li>
                <Link href="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-gold transition-colors">
                  Our Menu
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold transition-colors">
                  Visit &amp; Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Visit & Hours Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="saol-heading text-lg text-white">Visit Us</h3>
            <ul className="space-y-3 text-xs sm:text-sm font-light text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>
                  Door No. KMC VI-203 A, Counter No.04, Kasaragod Circle
                  &apos;F&apos; Block, Kasaragod, Kerala - 671121
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>Daily: 7:30 AM – 10:30 PM</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <a
                  href="tel:7511124013"
                  className="hover:text-gold transition-colors"
                >
                  7511124013
                </a>
              </li>
              <li className="flex items-center gap-3 pt-1">
                <Instagram className="w-4 h-4 text-gold shrink-0" />
                <span>@zaviosrestocafe</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light text-white/65">
          <p>© {new Date().getFullYear()} Zavios Resto Café. All rights reserved.</p>
          <p className="tracking-[0.2em] uppercase text-[11px] text-white/75">
            Artisan Coffee · Modern Dining
          </p>
        </div>
      </div>
    </footer>
  );
}
