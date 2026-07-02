import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: true,
    },
    shortDescription: {
      type: String,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    discountedPrice: {
      type: Number,
      min: 0,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "scented-candles",
        "decorative-candles",
        "car-diffusers",
        "room-diffusers",
        "decorative-items",
        "gift-sets",
      ],
    },
    images: [
      {
        url: { type: String, required: true },
        alt: { type: String, default: "" },
      },
    ],
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    weight: {
      type: Number, // in grams — required for Delhivery
      required: true,
    },
    dimensions: {
      length: Number, // cm
      width: Number,
      height: Number,
    },
    scent: String, // e.g. "Lavender", "Sandalwood"
    burnTime: String, // e.g. "40-45 hours"
    tags: [String],
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    ratings: {
      average: { type: Number, default: 0, min: 0, max: 5 },
      count: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

// Index for search and filtering
productSchema.index({ category: 1, isActive: 1 });
productSchema.index({ isFeatured: 1 });

export default mongoose.models.Product ||
  mongoose.model("Product", productSchema);