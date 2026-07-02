import connectDB from "../lib/db.js";
import Product from "../models/Product.js";

const products = [
  {
    name: "Sandalwood Serenity Candle",
    slug: "sandalwood-serenity-candle",
    description:
      "Hand-poured with 100% natural soy wax and pure sandalwood essential oil. Burns clean with a warm, grounding aroma that fills your space with calm.",
    shortDescription: "Warm, grounding sandalwood. 45-hour burn time.",
    price: 799,
    discountedPrice: 649,
    category: "scented-candles",
    images: [
      {
        url: "https://images.pexels.com/photos/3270223/pexels-photo-3270223.jpeg?auto=compress&cs=tinysrgb&w=800",
        alt: "Sandalwood Serenity Candle",
      },
    ],
    stock: 50,
    weight: 350,
    dimensions: { length: 8, width: 8, height: 10 },
    scent: "Sandalwood",
    burnTime: "45-50 hours",
    tags: ["sandalwood", "soy wax", "calming"],
    isFeatured: true,
    isActive: true,
  },
  {
    name: "Lavender Dreams Candle",
    slug: "lavender-dreams-candle",
    description:
      "Pure lavender essential oil blended with coconut wax for a soft, floral burn. Perfect for winding down after a long day.",
    shortDescription: "Soft floral lavender. 40-hour burn time.",
    price: 749,
    category: "scented-candles",
    images: [
      {
        url: "https://images.pexels.com/photos/4207892/pexels-photo-4207892.jpeg?auto=compress&cs=tinysrgb&w=800",
        alt: "Lavender Dreams Candle",
      },
    ],
    stock: 35,
    weight: 300,
    dimensions: { length: 7, width: 7, height: 9 },
    scent: "Lavender",
    burnTime: "40-45 hours",
    tags: ["lavender", "floral", "relaxing"],
    isFeatured: true,
    isActive: true,
  },
  {
    name: "Cedarwood & Amber Car Diffuser",
    slug: "cedarwood-amber-car-diffuser",
    description:
      "A sophisticated blend of cedarwood and warm amber for your car. Long-lasting fragrance that keeps your drive earthy and grounded.",
    shortDescription: "Earthy cedarwood and amber. Lasts 30 days.",
    price: 449,
    discountedPrice: 399,
    category: "car-diffusers",
    images: [
      {
        url: "https://images.pexels.com/photos/6707628/pexels-photo-6707628.jpeg?auto=compress&cs=tinysrgb&w=800",
        alt: "Cedarwood Amber Car Diffuser",
      },
    ],
    stock: 80,
    weight: 100,
    dimensions: { length: 4, width: 2, height: 8 },
    scent: "Cedarwood & Amber",
    tags: ["car diffuser", "cedarwood", "amber"],
    isFeatured: true,
    isActive: true,
  },
  {
    name: "Earthy Purity Gift Set",
    slug: "earthy-purity-gift-set",
    description:
      "The perfect Virgo starter set. Includes one scented candle, one car diffuser, and one room diffuser — all in our signature earthy fragrances. Beautifully boxed.",
    shortDescription: "3-piece curated gift set. Perfect for gifting.",
    price: 1499,
    discountedPrice: 1299,
    category: "gift-sets",
    images: [
      {
        url: "https://images.pexels.com/photos/5632397/pexels-photo-5632397.jpeg?auto=compress&cs=tinysrgb&w=800",
        alt: "Earthy Purity Gift Set",
      },
    ],
    stock: 20,
    weight: 800,
    dimensions: { length: 25, width: 15, height: 12 },
    scent: "Mixed",
    tags: ["gift", "set", "bundle"],
    isFeatured: true,
    isActive: true,
  },
  {
    name: "Vetiver & Patchouli Room Diffuser",
    slug: "vetiver-patchouli-room-diffuser",
    description:
      "A deep, earthy room diffuser with vetiver and patchouli. Fills your room with a rich, grounding fragrance that lasts up to 60 days.",
    shortDescription: "Deep earthy fragrance. Lasts 60 days.",
    price: 899,
    category: "room-diffusers",
    images: [
      {
        url: "https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg?auto=compress&cs=tinysrgb&w=800",
        alt: "Vetiver Patchouli Room Diffuser",
      },
    ],
    stock: 40,
    weight: 250,
    dimensions: { length: 6, width: 6, height: 15 },
    scent: "Vetiver & Patchouli",
    tags: ["room diffuser", "vetiver", "patchouli"],
    isFeatured: false,
    isActive: true,
  },
  {
    name: "Terracotta Pillar Candle",
    slug: "terracotta-pillar-candle",
    description:
      "A stunning unscented decorative pillar candle in warm terracotta tones. Adds earthy warmth to any corner of your home.",
    shortDescription: "Unscented decorative pillar. 60-hour burn time.",
    price: 599,
    category: "decorative-candles",
    images: [
      {
        url: "https://images.pexels.com/photos/6707631/pexels-photo-6707631.jpeg?auto=compress&cs=tinysrgb&w=800",
        alt: "Terracotta Pillar Candle",
      },
    ],
    stock: 30,
    weight: 500,
    dimensions: { length: 8, width: 8, height: 15 },
    scent: "Unscented",
    burnTime: "55-60 hours",
    tags: ["decorative", "pillar", "terracotta"],
    isFeatured: false,
    isActive: true,
  },
];

async function seed() {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("✓ Seeded", products.length, "products");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});