import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata = {
  title: "Virgo — The Earthy Purity",
  description:
    "Handcrafted scented candles, car diffusers, and decorative items. Pure. Earthy. Intentional.",
  keywords: ["scented candles", "car diffusers", "home decor", "virgo candles"],
  openGraph: {
    title: "Virgo — The Earthy Purity",
    description: "Handcrafted scented candles and home décor.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <AuthProvider>
          <CartProvider>
            {children}
            <WhatsAppButton />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}