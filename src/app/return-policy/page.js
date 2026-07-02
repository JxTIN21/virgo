import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ReturnPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 pt-32 pb-24">
        <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">
          Legal
        </p>
        <h1
          className="text-4xl md:text-5xl font-normal text-foreground mb-12"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Return Policy
        </h1>

        <div className="flex flex-col gap-10 text-sm text-muted-foreground leading-relaxed">
          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Our Return Window
            </h2>
            <p>
              We accept returns within 7 days of delivery for products that
              are unused, unopened, and in their original packaging. Due to
              the nature of our products — handcrafted candles and
              diffusers — we cannot accept returns on opened or used items
              for hygiene and safety reasons.
            </p>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Eligible Returns
            </h2>
            <ul className="flex flex-col gap-2 list-none">
              {[
                "Product received in damaged condition",
                "Wrong product delivered",
                "Product defective or not as described",
                "Unopened product within 7 days of delivery",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Non-Returnable Items
            </h2>
            <ul className="flex flex-col gap-2 list-none">
              {[
                "Opened or used candles or diffusers",
                "Gift sets that have been opened",
                "Sale or discounted items",
                "Items without original packaging",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              How to Initiate a Return
            </h2>
            <p>
              Email us at hello@virgocandles.in with your Order ID, reason
              for return, and photographs of the product. We will respond
              within 24 hours with return instructions. Do not ship the
              product back without our confirmation — unauthorised returns
              will not be processed.
            </p>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Refunds
            </h2>
            <p>
              Once your return is received and inspected, we will notify you
              of the approval or rejection. Approved refunds are processed
              within 5–7 business days to your original payment method. For
              COD orders, refunds are issued via bank transfer — please
              provide your bank details when initiating the return.
            </p>
          </section>

          <p className="text-xs text-muted-foreground border-t border-border pt-6">
            Last updated: June 2026. For questions, contact
            hello@virgocandles.in
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}