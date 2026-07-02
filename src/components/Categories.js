import Link from "next/link";

const categories = [
  {
    label: "Scented Candles",
    slug: "scented-candles",
    description: "Hand-poured, long-burning",
    bg: "bg-amber-950/40",
  },
  {
    label: "Car Diffusers",
    slug: "car-diffusers",
    description: "Earthy scents on the move",
    bg: "bg-stone-800/40",
  },
  {
    label: "Room Diffusers",
    slug: "room-diffusers",
    description: "Fill every corner",
    bg: "bg-zinc-800/40",
  },
  {
    label: "Gift Sets",
    slug: "gift-sets",
    description: "Curated with intention",
    bg: "bg-amber-900/30",
  },
  {
    label: "Decorative Items",
    slug: "decorative-items",
    description: "Earthy accents for your space",
    bg: "bg-stone-900/40",
  },
  {
    label: "Decorative Candles",
    slug: "decorative-candles",
    description: "Art you can burn",
    bg: "bg-zinc-900/40",
  },
];

export default function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 border-t border-border">
      <div className="mb-12">
        <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">
          Browse By
        </p>
        <h2
          className="text-4xl md:text-5xl font-normal text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Collections
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/shop?category=${cat.slug}`}
            className={`group relative rounded-2xl p-6 md:p-8 ${cat.bg} border border-border hover:border-primary/30 transition-all duration-300 hover:scale-[1.02]`}
          >
            <p className="text-xs text-muted-foreground mb-2 uppercase tracking-widest">
              {cat.description}
            </p>
            <h3
              className="text-xl md:text-2xl text-foreground group-hover:text-primary transition-colors"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {cat.label}
            </h3>
            <span className="absolute bottom-6 right-6 text-muted-foreground group-hover:text-primary transition-colors text-lg">
              →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}