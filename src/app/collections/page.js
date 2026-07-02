import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const COLLECTIONS = [
  {
    title: "Scented Candles",
    slug: "scented-candles",
    description:
      "Hand-poured with 100% natural soy and coconut wax. Each candle is crafted to burn clean and fill your space with pure, earthy fragrance.",
    note: "40–50 hour burn time · Natural wax · Essential oils only",
  },
  {
    title: "Decorative Candles",
    slug: "decorative-candles",
    description:
      "Art you can burn. Our decorative candles are sculpted by hand — each one unique, each one a quiet statement in your space.",
    note: "Handcrafted · Unscented · Limited runs",
  },
  {
    title: "Car Diffusers",
    slug: "car-diffusers",
    description:
      "Earthy scents for the road. Our car diffusers use pure fragrance oils — no synthetic chemicals, no harsh aerosols. Just clean, grounded aromas.",
    note: "Lasts 30 days · No synthetic chemicals · Clip-on design",
  },
  {
    title: "Room Diffusers",
    slug: "room-diffusers",
    description:
      "Fill every corner. Reed diffusers with deep, lasting fragrance that evolves over time — vetiver, patchouli, sandalwood, and more.",
    note: "Lasts 60 days · Reed diffuser · Refillable",
  },
  {
    title: "Decorative Items",
    slug: "decorative-items",
    description:
      "Earthy accents for your home. Terracotta vessels, woven holders, and organic forms that bring warmth to any corner.",
    note: "Handcrafted · Earthy materials · Limited stock",
  },
  {
    title: "Gift Sets",
    slug: "gift-sets",
    description:
      "Curated with intention. Our gift sets bring together Virgo's best — beautifully boxed and ready to give.",
    note: "Beautifully boxed · Multiple scents · Free gift note",
  },
];

export default function CollectionsPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24">
        {/* Header */}
        <div className="mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">
            Everything We Make
          </p>
          <h1
            className="text-5xl md:text-7xl font-normal text-foreground leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Our Collections
          </h1>
          <p className="text-muted-foreground text-base max-w-xl mt-6 leading-relaxed">
            Every product at Virgo begins with one question — does it serve
            the space, the person, and the planet? If yes, we make it.
          </p>
        </div>

        {/* Collections grid */}
        <div className="flex flex-col gap-px border border-border rounded-2xl overflow-hidden">
          {COLLECTIONS.map((col, i) => (
            <Link
              key={col.slug}
              href={`/shop?category=${col.slug}`}
              className="group flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 bg-background hover:bg-muted transition-colors border-b border-border last:border-0"
            >
              <div className="flex items-start gap-6">
                <span
                  className="text-4xl font-normal text-border group-hover:text-primary transition-colors"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2
                    className="text-2xl md:text-3xl font-normal text-foreground group-hover:text-primary transition-colors mb-2"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {col.title}
                  </h2>
                  <p className="text-sm text-muted-foreground max-w-lg leading-relaxed">
                    {col.description}
                  </p>
                  <p className="text-xs text-primary mt-3 tracking-wider">
                    {col.note}
                  </p>
                </div>
              </div>
              <span className="text-muted-foreground group-hover:text-foreground transition-colors text-2xl shrink-0">
                →
              </span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}