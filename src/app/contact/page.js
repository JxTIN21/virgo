"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const phone = "919919206912";
    const message = encodeURIComponent(
      `Hi! I'm ${form.name} (${form.email}).\n\n${form.message}`,
    );

    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");

    setSent(true);
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        <div className="mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">
            Get In Touch
          </p>
          <h1
            className="text-5xl md:text-6xl font-normal text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Contact Us
          </h1>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact info */}
          <div className="flex flex-col gap-8">
            <div>
              <h2
                className="text-xl text-foreground mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Reach us directly
              </h2>
              <div className="flex flex-col gap-3 text-sm text-muted-foreground">
                <p>
                  Email:{" "}
                  <a
                    href="mailto:hello@virgocandles.in"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    hello@virgocandles.in
                  </a>
                </p>
                <p>
                  Phone:{" "}
                  <a
                    href="tel:+919876543210"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    +91 98765 43210
                  </a>
                </p>
                <p>
                  WhatsApp:{" "}
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    Chat with us
                  </a>
                </p>
              </div>
            </div>

            <div>
              <h2
                className="text-xl text-foreground mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Business hours
              </h2>
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                <p>Monday – Saturday: 10am – 7pm IST</p>
                <p>Sunday: Closed</p>
              </div>
            </div>

            <div>
              <h2
                className="text-xl text-foreground mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Order enquiries
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                For order tracking, returns, or shipping issues, please
                include your Order ID in your message. We respond within
                24 hours on business days.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div>
            {sent ? (
              <div className="border border-border rounded-2xl p-8 text-center">
                <h2
                  className="text-2xl text-foreground mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Message sent
                </h2>
                <p className="text-sm text-muted-foreground">
                  We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {[
                  { label: "Your Name", key: "name", type: "text" },
                  { label: "Email", key: "email", type: "email" },
                ].map(({ label, key, type }) => (
                  <div key={key}>
                    <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                      {label}
                    </label>
                    <input
                      type={type}
                      required
                      value={form[key]}
                      onChange={(e) =>
                        setForm({ ...form, [key]: e.target.value })
                      }
                      className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
                    />
                  </div>
                ))}

                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="liquid-glass rounded-full py-3 text-sm text-foreground hover:scale-[1.02] transition-transform disabled:opacity-50"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}