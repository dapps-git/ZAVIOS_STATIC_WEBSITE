"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const LEFT_LINKS = [
  { href: "/", label: "HOME" },
  { href: "/menu", label: "MENU" },
  { href: "/about", label: "ABOUT" },
];

const RIGHT_LINKS = [
  { href: "/gallery", label: "GALLERY" },
  { href: "/contact", label: "CONTACT" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-forest/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 h-16 md:h-20 flex items-center justify-between">
        {/* Left Navigation (Desktop) */}
        <nav
          aria-label="Primary left navigation"
          className="hidden md:flex items-center gap-8 lg:gap-11 flex-1"
        >
          {LEFT_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative text-[12px] tracking-[0.2em] font-medium transition-colors py-1.5 ${
                isActive(link.href)
                  ? "text-forest font-semibold"
                  : "text-ink/80 hover:text-forest"
              }`}
            >
              {link.label}
              {isActive(link.href) && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-gold rounded-full" />
              )}
            </Link>
          ))}
        </nav>

        {/* Center Brand Logo */}
        <Link
          href="/"
          className="flex items-center justify-center shrink-0 focus:outline-none"
          aria-label="Zavios Resto Café Home"
        >
          <img
            src="/images/zavios-logo-clean.png"
            alt="Zavios Resto Café"
            className="h-8 sm:h-9 md:h-10 w-auto object-contain"
          />
        </Link>

        {/* Right Navigation (Desktop) */}
        <nav
          aria-label="Primary right navigation"
          className="hidden md:flex items-center justify-end gap-8 lg:gap-11 flex-1"
        >
          {RIGHT_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative text-[12px] tracking-[0.2em] font-medium transition-colors py-1.5 ${
                isActive(link.href)
                  ? "text-forest font-semibold"
                  : "text-ink/80 hover:text-forest"
              }`}
            >
              {link.label}
              {isActive(link.href) && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-gold rounded-full" />
              )}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 text-forest hover:bg-forest/5 rounded-lg transition-colors"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-forest/10 px-6 py-6">
          <nav className="flex flex-col gap-4">
            {[...LEFT_LINKS, ...RIGHT_LINKS].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-xs tracking-[0.2em] font-medium py-2 border-b border-forest/5 flex items-center justify-between ${
                  isActive(link.href) ? "text-forest font-semibold" : "text-ink/80"
                }`}
              >
                <span>{link.label}</span>
                {isActive(link.href) && (
                  <span className="w-6 h-[2px] bg-gold rounded-full" />
                )}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
