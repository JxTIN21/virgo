import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <h3
            className="text-2xl text-foreground mb-2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Virgo<sup className="text-xs">®</sup>
          </h3>
          <p className="text-xs text-muted-foreground tracking-widest uppercase mb-4">
            The Earthy Purity
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Handcrafted candles and home décor made with pure, natural
            ingredients.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-foreground mb-4">
            Shop
          </h4>
          <ul className="flex flex-col gap-2">
            {[
              ["Scented Candles", "/shop?category=scented-candles"],
              ["Car Diffusers", "/shop?category=car-diffusers"],
              ["Gift Sets", "/shop?category=gift-sets"],
              ["All Products", "/shop"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-foreground mb-4">
            Info
          </h4>
          <ul className="flex flex-col gap-2">
            {[
              ["About Us", "/about"],
              ["Contact", "/contact"],
              ["Shipping Policy", "/shipping-policy"],
              ["Return Policy", "/return-policy"],
              ["Privacy Policy", "/privacy-policy"],
              ["Terms of Service", "/terms"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-foreground mb-4">
            Contact
          </h4>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            <li>jatinsrivastava4104@gmail.com</li>
            <li>+91 99192 06912</li>
            <li className="pt-2">
              <a
                href="https://www.instagram.com/__ja.t.in_21_?igsh=MWRjaTIydGh2c3Vi&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                Instagram →
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Virgo. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Made with intention in India 🌿
          </p>
        </div>
      </div>
    </footer>
  );
}