import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        {/* Hero */}
        <div className="mb-20">
          <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4">
            Our Story
          </p>
          <h1
            className="text-5xl md:text-7xl font-normal text-foreground leading-[0.95] mb-8"
            style={{ fontFamily: "var(--font-display)" }}
          >
            The Earthy Purity
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Virgo was born from a simple belief — that the things we bring
            into our homes should be as pure as the intentions behind them.
          </p>
        </div>

        {/* Story sections */}
        <div className="flex flex-col gap-16">
          <div className="grid md:grid-cols-2 gap-10 border-t border-border pt-10">
            <h2
              className="text-3xl font-normal text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Where it began
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We started in a small kitchen in India, hand-pouring candles
              with nothing but soy wax, essential oils, and the conviction
              that people deserve better than synthetic fragrances and mass
              production. That kitchen is still where every Virgo product
              begins.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 border-t border-border pt-10">
            <h2
              className="text-3xl font-normal text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              What we believe
            </h2>
            <div className="flex flex-col gap-4 text-muted-foreground leading-relaxed">
              <p>
                We believe that slow is better than fast. That natural is
                better than synthetic. That a candle burning in your room
                should add to the air, not take from it.
              </p>
              <p>
                Every ingredient we use is chosen for what it doesn't
                contain as much as for what it does. No paraffin. No
                synthetic fragrance. No compromise.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10 border-t border-border pt-10">
            <h2
              className="text-3xl font-normal text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Our process
            </h2>
            <div className="flex flex-col gap-4 text-muted-foreground leading-relaxed">
              <p>
                Every candle is hand-poured in small batches. Every diffuser
                is filled by hand. We don't use machines because we believe
                the human touch changes the product — and we think you can
                feel it.
              </p>
              <p>
                We source our wax, wicks, and fragrance oils from suppliers
                who share our values. We test every batch before it ships.
                And we never release a product we wouldn't burn in our own
                homes.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="border-t border-border pt-10">
            <h2
              className="text-3xl font-normal text-foreground mb-8"
              style={{ fontFamily: "var(--font-display)" }}
            >
              What we stand for
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { title: "Natural", desc: "100% soy and coconut wax. Essential oils only." },
                { title: "Handcrafted", desc: "Every product made by hand in small batches." },
                { title: "Honest", desc: "No greenwashing. No false claims. Just truth." },
                { title: "Intentional", desc: "Every product exists for a reason." },
              ].map((v) => (
                <div key={v.title} className="border border-border rounded-xl p-5">
                  <h3
                    className="text-lg text-foreground mb-2"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {v.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}