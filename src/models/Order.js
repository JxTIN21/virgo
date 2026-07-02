import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      unique: true,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        name: String,
        image: String,
        price: Number,
        quantity: Number,
      },
    ],
    shippingAddress: {
      name: String,
      phone: String,
      line1: String,
      line2: String,
      city: String,
      state: String,
      pincode: String,
    },
    pricing: {
      subtotal: Number,
      shippingCharge: Number,
      discount: Number,
      total: Number,
    },
    payment: {
      method: { type: String, default: "razorpay" },
      razorpayOrderId: String,
      razorpayPaymentId: String,
      razorpaySignature: String,
      status: {
        type: String,
        enum: ["pending", "paid", "failed", "refunded"],
        default: "pending",
      },
      paidAt: Date,
    },
    shipping: {
      trackingUrl: String,
      trackingId: String,
      status: {
        type: String,
        enum: [
          "processing",
          "packed",
          "dispatched",
          "in-transit",
          "delivered",
          "returned",
          "cancelled",
        ],
        default: "processing",
      },
      estimatedDelivery: Date,
      dispatchedAt: Date,
      deliveredAt: Date,
    },
    whatsappNotified: {
      type: Boolean,
      default: false,
    },
    notes: String,
  },
  { timestamps: true },
);

orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ "payment.status": 1 });
orderSchema.index({ "shipping.status": 1 });

export default mongoose.models.Order || mongoose.model("Order", orderSchema);
