export interface MenuItem {
  id: string;
  name: string;
  category: "Artisan Coffee" | "All-Day Brunch" | "Bakery & Pastries" | "Signature Plates";
  price: string;
  description: string;
  tag?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "zavios-velvet-latte",
    name: "Zavios Velvet Latte",
    category: "Artisan Coffee",
    price: "$5.50",
    description:
      "Double-shot house-roasted espresso folded into silky micro-foam with a hint of Madagascar vanilla.",
    tag: "House Favorite",
  },
  {
    id: "cardamom-cortado",
    name: "Spiced Cardamom Cortado",
    category: "Artisan Coffee",
    price: "$5.00",
    description:
      "Equal parts rich espresso and warm textured milk infused with freshly crushed green cardamom.",
  },
  {
    id: "cold-brew-tonic",
    name: "Citrus Cold Brew Tonic",
    category: "Artisan Coffee",
    price: "$5.75",
    description:
      "18-hour single-origin cold brew poured over botanical tonic water with dehydrated blood orange.",
    tag: "Refreshing",
  },
  {
    id: "pour-over-v60",
    name: "Single-Origin V60 Pour Over",
    category: "Artisan Coffee",
    price: "$6.25",
    description:
      "Hand-brewed Ethiopian Yirgacheffe highlighting bright jasmine, bergamot, and honeyed stone fruit.",
  },
  {
    id: "avocado-poached-tartine",
    name: "Sourdough Avocado Tartine",
    category: "All-Day Brunch",
    price: "$14.50",
    description:
      "Country sourdough, smashed Hass avocado, two pasture-raised poached eggs, Aleppo chili oil, and micro-herbs.",
    tag: "Chef's Pick",
  },
  {
    id: "brioche-french-toast",
    name: "Caramelized Brioche French Toast",
    category: "All-Day Brunch",
    price: "$15.00",
    description:
      "Thick-cut house brioche, whipped mascarpone, roasted figs, toasted pistachios, and warm maple syrup.",
  },
  {
    id: "truffle-scrambled-croissant",
    name: "Truffle Folded Eggs & Croissant",
    category: "All-Day Brunch",
    price: "$16.00",
    description:
      "Buttery laminated croissant filled with soft-folded black truffle eggs, aged gruyère, and chives.",
  },
  {
    id: "brown-butter-croissant",
    name: "Cultured Butter Croissant",
    category: "Bakery & Pastries",
    price: "$4.75",
    description:
      "27-layer French-style pastry baked golden every morning for a shatteringly crisp crust and honeycomb crumb.",
    tag: "Baked Fresh",
  },
  {
    id: "cardamom-morning-bun",
    name: "Swedish Cardamom Knot",
    category: "Bakery & Pastries",
    price: "$5.25",
    description:
      "Braided sweet brioche dough swirled with brown butter, pearl sugar, and aromatic cardamom.",
  },
  {
    id: "herb-roasted-chicken",
    name: "Pan-Roasted Herb Chicken",
    category: "Signature Plates",
    price: "$21.00",
    description:
      "Free-range half chicken with charred lemon jus, rosemary baby potatoes, and seasonal market greens.",
  },
  {
    id: "wild-mushroom-risotto",
    name: "Wild Mushroom & Sage Risotto",
    category: "Signature Plates",
    price: "$19.50",
    description:
      "Slow-simmered Carnaroli rice with roasted chanterelles, crispy sage, aged Parmigiano, and white truffle oil.",
    tag: "Vegetarian",
  },
];

export const GALLERY_ITEMS = [
  {
    src: "/images/hero-coffee.jpg",
    alt: "Zavios signature latte art in a deep forest green ceramic cup",
    caption: "Morning Rituals & Latte Art",
    span: "md:col-span-2",
  },
  {
    src: "/images/about-interior.jpg",
    alt: "Warm sunlit Zavios Resto Café interior with forest green walls and brass lamps",
    caption: "Our Warm Dining Room",
    span: "",
  },
  {
    src: "/images/menu-brunch.jpg",
    alt: "Sourdough avocado tartine with iced pour-over coffee",
    caption: "All-Day Artisan Brunch",
    span: "",
  },
  {
    src: "/images/menu-pastry.jpg",
    alt: "Freshly baked croissants and cardamom buns beside a morning cappuccino",
    caption: "Fresh From the Oven",
    span: "md:col-span-2",
  },
];
