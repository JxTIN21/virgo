import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ValuesStrip from "@/components/ValuesStrip";
import FeaturedProducts from "@/components/FeaturedProducts";
import Categories from "@/components/Categories";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ValuesStrip />
      <FeaturedProducts />
      <Categories />
      <Footer />
    </main>
  );
}