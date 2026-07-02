import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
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
          Terms of Service
        </h1>

        <div className="flex flex-col gap-10 text-sm text-muted-foreground leading-relaxed">
          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Acceptance of Terms
            </h2>
            <p>
              By accessing or using the Virgo website or mobile application,
              you agree to be bound by these Terms of Service. If you do not
              agree, please do not use our services. We reserve the right to
              update these terms at any time — continued use constitutes
              acceptance.
            </p>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Products and Pricing
            </h2>
            <p>
              All products are subject to availability. We reserve the right
              to discontinue any product at any time. Prices are in Indian
              Rupees (INR) and include applicable taxes. We reserve the right
              to change prices without notice, but confirmed orders will
              always be fulfilled at the price shown at checkout.
            </p>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Orders and Payment
            </h2>
            <p>
              By placing an order, you confirm that the information provided
              is accurate and that you are authorised to use the payment
              method. We reserve the right to cancel orders that appear
              fraudulent or where stock is unavailable. Payment is processed
              securely by Razorpay — we do not store card details.
            </p>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              User Accounts
            </h2>
            <p>
              You are responsible for maintaining the confidentiality of your
              account credentials. You agree to notify us immediately of any
              unauthorised use of your account. We reserve the right to
              suspend or terminate accounts that violate these terms or engage
              in fraudulent activity.
            </p>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Intellectual Property
            </h2>
            <p>
              All content on the Virgo website and application — including
              text, images, logos, and product designs — is the intellectual
              property of Virgo and its creators. The application was designed
              and developed by Jatin Srivastava. Unauthorised reproduction or
              distribution is prohibited.
            </p>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Limitation of Liability
            </h2>
            <p>
              Virgo shall not be liable for any indirect, incidental, or
              consequential damages arising from the use of our products or
              services. Our maximum liability is limited to the value of the
              order in question. We are not responsible for delays caused by
              courier partners or events beyond our control.
            </p>
          </section>

          <section>
            <h2
              className="text-xl text-foreground mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Governing Law
            </h2>
            <p>
              These terms are governed by the laws of India. Any disputes
              shall be subject to the exclusive jurisdiction of the courts
              of Delhi, India.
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