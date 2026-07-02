import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ShippingPolicyPage() {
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
          Shipping Policy
        </h1>

        <div className="flex flex-col gap-10 text-sm text-muted-foreground leading-relaxed">
          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Processing Time
            </h2>
            <p>
              All orders are processed within 1–2 business days after payment
              confirmation. Orders placed on Sundays or public holidays will be
              processed the next business day. You will receive a WhatsApp
              notification once your order is dispatched.
            </p>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Delivery Time
            </h2>
            <p>
              We ship across India via Delhivery. Standard delivery takes 5–7
              business days depending on your location. Metro cities typically
              receive orders in 3–4 business days. Remote or hilly areas may
              take up to 10 business days.
            </p>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Shipping Charges
            </h2>
            <p>
              We offer free shipping on all orders above ₹999. A flat shipping
              charge of ₹99 applies to orders below ₹999. Shipping charges are
              non-refundable unless the order is cancelled before dispatch.
            </p>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Order Tracking
            </h2>
            <p>
              Once your order is dispatched, you will receive a tracking
              waybill number via WhatsApp. You can track your order directly
              on the Delhivery website or through your order history on our
              website and app.
            </p>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Damaged or Lost Shipments
            </h2>
            <p>
              If your order arrives damaged, please photograph the package and
              product immediately and contact us within 48 hours at
              hello@virgocandles.in. We will arrange a replacement or refund.
              For lost shipments, please allow 10 business days before
              reporting — most delays resolve within this window.
            </p>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Cash on Delivery
            </h2>
            <p>
              COD is available across most pin codes in India. If COD is not
              available for your pin code, you will be notified at checkout.
              Please ensure someone is available at the delivery address to
              accept and pay for the order.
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