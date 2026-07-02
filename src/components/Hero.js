"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55 z-10" />

      {/* Gradient at bottom for smooth section transition */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-linear-to-t from-background to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center flex-1 text-center px-6 pt-32 pb-24">
        {/* Tag line */}
        <p className="animate-fade-rise text-xs tracking-[0.3em] uppercase text-primary mb-6">
          Handcrafted in India
        </p>

        {/* H1 */}
        <h1
          className="animate-fade-rise-delay text-5xl sm:text-7xl md:text-8xl font-normal leading-[0.95] tracking-tight max-w-5xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Where <em className="not-italic text-primary">stillness</em> finds its{" "}
          <em className="not-italic text-muted-foreground">scent.</em>
        </h1>

        {/* Subtext */}
        <p className="animate-fade-rise-delay-2 text-muted-foreground text-base sm:text-lg max-w-xl mt-8 leading-relaxed">
          Pure ingredients, earthy fragrances, and intentional craft — Virgo
          brings warmth to every corner of your world.
        </p>

        {/* CTAs */}
        <div className="animate-fade-rise-delay-3 flex flex-col sm:flex-row items-center gap-4 mt-12">
          <Link
            href="/shop"
            className="liquid-glass rounded-full px-10 py-4 text-sm text-foreground hover:scale-[1.03] transition-transform cursor-pointer"
          >
            Explore Collection
          </Link>
          <Link
            href="/about"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Our Story →
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-20 flex justify-center pb-8 animate-fade-in">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
          <div className="w-px h-8 bg-muted-foreground/40" />
        </div>
      </div>
    </section>
  );
}
