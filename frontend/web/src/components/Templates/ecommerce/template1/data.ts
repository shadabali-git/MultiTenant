// Demo data + dummy image URLs. Every image URL has its size in it (WIDTHxHEIGHT),
// so you can swap in real images of the same size later. Change CURRENCY here.
export const CURRENCY = "$";
export const money = (n: number) => `${CURRENCY}${n.toFixed(2)}`;

const ph = (w: number, h: number, text: string, bg = "f1f1ee", fg = "222222") =>
  `https://placehold.co/${w}x${h}/${bg}/${fg}/png?text=${encodeURIComponent(text)}`;

export const IMAGES = {
  hero: [
    ph(1920, 1080, "Hero 1 1920x1080", "7d6a55", "ffffff"),
    ph(1920, 1080, "Hero 2 1920x1080", "4f6475", "ffffff"),
    ph(1920, 1080, "Hero 3 1920x1080", "5c6b57", "ffffff"),
  ],
  model: [
    ph(800, 1100, "Model 1 800x1100", "c9c6bd", "333333"),
    ph(800, 1100, "Model 2 800x1100", "b8c4cc", "333333"),
    ph(800, 1100, "Model 3 800x1100", "d1c7b8", "333333"),
    ph(800, 1100, "Model 4 800x1100", "bfc9b5", "333333"),
  ],
  futuristic: ph(700, 900, "Look 700x900", "3b5bdb", "ffffff"),
  cta: ph(1600, 1000, "CTA 1600x1000", "8a9a86", "ffffff"),
  brands: [ph(240, 80, "Brand 1 240x80", "ffffff", "111111"), ph(240, 80, "Brand 2 240x80", "ffffff", "111111")],
  avatars: [ph(64, 64, "A", "e8a317", "111111"), ph(64, 64, "B", "e4572e", "ffffff"), ph(64, 64, "C", "3b5bdb", "ffffff")],
};

export type Cat = "men" | "women" | "kids" | "gifts";
export type Product = {
  id: number; name: string; cat: Cat; collection: "eco" | "tech" | "classic" | "new";
  price: number; was?: number; rating: number; reviews: number; desc: string;
  sizes: string[]; colors: { name: string; hex: string }[]; img: string;
};

export const COLLECTIONS = [
  { id: "new", label: "New arrivals" },
  { id: "eco", label: "Eco materials" },
  { id: "tech", label: "Tech inspired" },
  { id: "classic", label: "Classics" },
];

const APPAREL = ["S", "M", "L", "XL"], SHOES = ["40", "41", "42", "43", "44"], ONE = ["One size"], KIDS = ["4Y", "6Y", "8Y", "10Y"];
const C = {
  green: { name: "Moss", hex: "#5d7a3a" }, sand: { name: "Sand", hex: "#d8c9a8" }, ink: { name: "Ink", hex: "#16181d" },
  blue: { name: "Cobalt", hex: "#2f54d6" }, rust: { name: "Rust", hex: "#b4532a" }, cream: { name: "Cream", hex: "#f3efe4" },
  yellow: { name: "Mustard", hex: "#e0a526" }, pink: { name: "Blush", hex: "#e8b4b4" },
};

let n = 0;
const p = (name: string, cat: Cat, collection: Product["collection"], price: number, sizes: string[], colors: Product["colors"], was?: number): Product => {
  n += 1;
  return {
    id: n, name, cat, collection, price, was, sizes, colors,
    rating: 4 + ((n * 7) % 10) / 10, reviews: 12 + n * 9,
    desc: "Soft, durable and made with responsibly sourced materials. Relaxed fit, finished with small details you will notice every time you wear it.",
    img: ph(600, 700, name),
  };
};

export const products: Product[] = [
  p("Silk Whisper Shirt", "men", "eco", 48, APPAREL, [C.green, C.sand]),
  p("Court Runner Sneaker", "men", "classic", 89, SHOES, [C.rust, C.cream], 120),
  p("Sunburst Overshirt", "men", "eco", 64, APPAREL, [C.yellow, C.sand]),
  p("Weave Crossbody Bag", "women", "classic", 120, ONE, [C.sand, C.ink]),
  p("Harbour Spezial Sneaker", "men", "new", 95, SHOES, [C.blue, C.cream]),
  p("Aurora Leather Tote", "women", "classic", 140, ONE, [C.rust, C.ink], 180),
  p("Neon Trail Sneaker", "women", "tech", 110, SHOES, [C.pink, C.green]),
  p("Quilted Chore Jacket", "men", "tech", 150, APPAREL, [C.sand, C.ink]),
  p("Gold Link Watch", "gifts", "classic", 210, ONE, [C.yellow]),
  p("Patchwork Utility Jacket", "women", "tech", 175, APPAREL, [C.green, C.blue]),
  p("City Cap", "men", "new", 32, ONE, [C.yellow, C.ink]),
  p("Colourblock Fleece", "men", "new", 98, APPAREL, [C.green, C.cream], 130),
  p("Pleated Midi Skirt", "women", "eco", 72, APPAREL, [C.rust, C.ink]),
  p("Mini Explorer Backpack", "kids", "classic", 45, ONE, [C.blue, C.yellow]),
  p("Kids Rain Shell", "kids", "tech", 58, KIDS, [C.yellow, C.blue], 80),
  p("Kids Canvas Sneaker", "kids", "classic", 39, KIDS, [C.cream, C.blue]),
  p("Linen Wrap Dress", "women", "eco", 88, APPAREL, [C.cream, C.pink]),
  p("Merino Knit Gift Set", "gifts", "eco", 65, ONE, [C.sand, C.green]),
  p("Leather Card Holder", "gifts", "classic", 36, ONE, [C.rust, C.ink]),
  p("Tech Track Jacket", "men", "tech", 130, APPAREL, [C.blue, C.ink]),
  p("Kids Organic Tee Set", "kids", "eco", 28, KIDS, [C.green, C.cream]),
  p("Ribbed Turtleneck", "women", "eco", 54, APPAREL, [C.cream, C.ink]),
  p("Kids Puffer Vest", "kids", "new", 49, KIDS, [C.rust, C.blue]),
  p("Silk Scarf Gift Box", "gifts", "new", 58, ONE, [C.pink, C.blue]),
];

export const gallery = (pr: Product) => [pr.img, ...[2, 3, 4].map((i) => ph(600, 700, `${pr.name} ${i}`, "e9e8e3"))];
export const discount = (pr: Product) => (pr.was ? Math.round((1 - pr.price / pr.was) * 100) : 0);
