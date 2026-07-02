import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>

        <div className="flex flex-col gap-10 text-sm text-muted-foreground leading-relaxed">
          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Information We Collect
            </h2>
            <p>
              When you create an account or place an order, we collect your
              name, email address, phone number, and shipping address. We also
              collect order history and product preferences to improve your
              experience. We do not collect payment card details — all
              payments are processed securely by Razorpay.
            </p>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              How We Use Your Information
            </h2>
            <ul className="flex flex-col gap-2 list-none">
              {[
                "To process and fulfil your orders",
                "To send order confirmations and shipping updates via WhatsApp",
                "To respond to your enquiries",
                "To improve our products and services",
                "To send occasional offers (only if you opt in)",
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
              Data Storage and Security
            </h2>
            <p>
              Your data is stored securely on MongoDB Atlas with
              industry-standard encryption. Passwords are hashed using
              bcrypt and never stored in plain text. Authentication tokens
              are stored in HTTP-only cookies and never exposed to the
              browser. We do not sell your data to third parties.
            </p>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Third Party Services
            </h2>
            <p>
              We use the following third-party services to operate our
              business. Each has its own privacy policy:
            </p>
            <ul className="flex flex-col gap-2 list-none mt-3">
              {[
                "Razorpay — payment processing",
                "Delhivery — shipping and logistics",
                "Twilio — WhatsApp order notifications",
                "MongoDB Atlas — data storage",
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
              Your Rights
            </h2>
            <p>
              You have the right to access, correct, or delete your personal
              data at any time. To exercise these rights, email us at
              hello@virgocandles.in. We will respond within 7 business days.
              You may also delete your account directly from the app or
              website settings.
            </p>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Cookies
            </h2>
            <p>
              We use a single HTTP-only cookie to manage your login session.
              This cookie does not track you across other websites and is
              deleted when you sign out. We do not use advertising or
              analytics cookies.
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