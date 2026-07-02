"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const CATEGORIES = [
  "scented-candles",
  "decorative-candles",
  "car-diffusers",
  "room-diffusers",
  "decorative-items",
  "gift-sets",
];

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    shortDescription: "",
    price: "",
    discountedPrice: "",
    category: "scented-candles",
    images: [{ url: "", alt: "" }],
    stock: "",
    weight: "",
    dimensions: { length: "", width: "", height: "" },
    scent: "",
    burnTime: "",
    tags: "",
    isFeatured: false,
    isActive: true,
  });

  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .trim();
  };

  const handleNameChange = (e) => {
    const name = e.target.value;
    setForm((f) => ({
      ...f,
      name,
      slug: generateSlug(name),
    }));
  };

  const handleImageChange = (index, field, value) => {
    const images = [...form.images];
    images[index][field] = value;
    setForm((f) => ({ ...f, images }));
  };

  const addImage = () => {
    setForm((f) => ({ ...f, images: [...f.images, { url: "", alt: "" }] }));
  };

  const removeImage = (index) => {
    setForm((f) => ({
      ...f,
      images: f.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const payload = {
      ...form,
      price: parseFloat(form.price),
      discountedPrice: form.discountedPrice
        ? parseFloat(form.discountedPrice)
        : undefined,
      stock: parseInt(form.stock),
      weight: parseFloat(form.weight),
      dimensions: {
        length: parseFloat(form.dimensions.length) || 0,
        width: parseFloat(form.dimensions.width) || 0,
        height: parseFloat(form.dimensions.height) || 0,
      },
      tags: form.tags
        ? form.tags.split(",").map((t) => t.trim()).filter(Boolean)
        : [],
      images: form.images.filter((img) => img.url),
    };

    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    setLoading(false);

    if (data.success) {
      router.push("/admin/products");
    } else {
      setError(data.error || "Failed to create product");
    }
  };

  return (
    <div>
      <button
        onClick={() => router.push("/admin/products")}
        className="text-xs text-muted-foreground hover:text-foreground transition-colors mb-6 block"
      >
        ← Back to Products
      </button>

      <h1
        className="text-3xl font-normal text-foreground mb-8"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Add Product
      </h1>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
        {/* Basic info */}
        <div className="col-span-2 liquid-glass rounded-2xl p-6">
          <h2
            className="text-lg text-foreground mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Basic Info
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                Product Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={handleNameChange}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                Slug (auto-generated)
              </label>
              <input
                type="text"
                required
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
              />
            </div>
            <div className="col-span-2">
              <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                Description
              </label>
              <textarea
                required
                rows={4}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors resize-none"
              />
            </div>
            <div className="col-span-2">
              <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                Short Description
              </label>
              <input
                type="text"
                value={form.shortDescription}
                onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="liquid-glass rounded-2xl p-6">
          <h2
            className="text-lg text-foreground mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Pricing & Stock
          </h2>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                Price (₹)
              </label>
              <input
                type="number"
                required
                min="0"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                Discounted Price (₹) — optional
              </label>
              <input
                type="number"
                min="0"
                value={form.discountedPrice}
                onChange={(e) => setForm({ ...form, discountedPrice: e.target.value })}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                Stock
              </label>
              <input
                type="number"
                required
                min="0"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Category & Details */}
        <div className="liquid-glass rounded-2xl p-6">
          <h2
            className="text-lg text-foreground mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Category & Details
          </h2>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat.replace(/-/g, " ")}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                Scent
              </label>
              <input
                type="text"
                value={form.scent}
                onChange={(e) => setForm({ ...form, scent: e.target.value })}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
                placeholder="e.g. Sandalwood"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                Burn Time
              </label>
              <input
                type="text"
                value={form.burnTime}
                onChange={(e) => setForm({ ...form, burnTime: e.target.value })}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
                placeholder="e.g. 40-45 hours"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={form.tags}
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
                placeholder="e.g. soy wax, calming, gift"
              />
            </div>
          </div>
        </div>

        {/* Shipping dimensions */}
        <div className="liquid-glass rounded-2xl p-6">
          <h2
            className="text-lg text-foreground mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Shipping Info
          </h2>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                Weight (grams)
              </label>
              <input
                type="number"
                required
                min="1"
                value={form.weight}
                onChange={(e) => setForm({ ...form, weight: e.target.value })}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {["length", "width", "height"].map((dim) => (
                <div key={dim}>
                  <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                    {dim} (cm)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.dimensions[dim]}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        dimensions: {
                          ...form.dimensions,
                          [dim]: e.target.value,
                        },
                      })
                    }
                    className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Flags */}
        <div className="liquid-glass rounded-2xl p-6">
          <h2
            className="text-lg text-foreground mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Visibility
          </h2>
          <div className="flex flex-col gap-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) =>
                  setForm({ ...form, isFeatured: e.target.checked })
                }
                className="accent-primary w-4 h-4"
              />
              <span className="text-sm text-foreground">
                Featured on homepage
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) =>
                  setForm({ ...form, isActive: e.target.checked })
                }
                className="accent-primary w-4 h-4"
              />
              <span className="text-sm text-foreground">
                Active (visible in store)
              </span>
            </label>
          </div>
        </div>

        {/* Images */}
        <div className="col-span-2 liquid-glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2
              className="text-lg text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Images
            </h2>
            <button
              type="button"
              onClick={addImage}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              + Add Image
            </button>
          </div>

          <div className="flex flex-col gap-4">
            {form.images.map((img, index) => (
              <div key={index} className="grid grid-cols-2 gap-3 items-end">
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={img.url}
                    onChange={(e) =>
                      handleImageChange(index, "url", e.target.value)
                    }
                    className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
                    placeholder="https://..."
                  />
                </div>
                <div className="flex gap-3">
                  <div className="flex-1">
                    <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                      Alt Text
                    </label>
                    <input
                      type="text"
                      value={img.alt}
                      onChange={(e) =>
                        handleImageChange(index, "alt", e.target.value)
                      }
                      className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
                      placeholder="Product description"
                    />
                  </div>
                  {form.images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="text-xs text-red-400 hover:text-red-300 transition-colors self-end pb-3"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="col-span-2 flex justify-end gap-4">
          <button
            type="button"
            onClick={() => router.push("/admin/products")}
            className="px-8 py-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="liquid-glass rounded-full px-10 py-3 text-sm text-foreground hover:scale-[1.02] transition-transform disabled:opacity-50"
          >
            {loading ? "Saving..." : "Add Product"}
          </button>
        </div>
      </form>
    </div>
  );
}