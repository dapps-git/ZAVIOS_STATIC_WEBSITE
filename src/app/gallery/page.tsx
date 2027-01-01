import { GALLERY_ITEMS } from "@/data/cafeData";

export default function GalleryPage() {
  return (
    <div className="bg-cream min-h-screen py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="max-w-2xl space-y-4 mb-12">
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-forest">
              Visual Journal
            </span>
            <span className="w-14 h-[1.5px] bg-gold" />
          </div>
          <h1 className="saol-heading text-4xl sm:text-5xl text-forest">
            Inside Zavios Resto Café
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
            Sunlit mornings, freshly pulled espresso, and the warm atmosphere of
            our dining room.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {GALLERY_ITEMS.map((item, index) => (
            <figure
              key={index}
              className={`bg-white p-2.5 shadow-md group ${item.span}`}
            >
              <div className="overflow-hidden aspect-[16/10]">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="pt-3.5 pb-1.5 px-1 flex items-center justify-between">
                <span className="font-serif text-lg text-forest">
                  {item.caption}
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-muted">
                  Zavios
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}

