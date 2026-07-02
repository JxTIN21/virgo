import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Cart from "@/models/Cart";
import Product from "@/models/Product";
import razorpay from "@/lib/razorpay";
import { requireAuth } from "@/lib/authGuard";
import { z } from "zod";

const addressSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  line1: z.string().min(5),
  line2: z.string().optional(),
  city: z.string().min(2),
  state: z.string().min(2),
  pincode: z.string().length(6),
});

export async function POST(request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  try {
    await connectDB();

    const body = await request.json();

    const parsed = addressSchema.safeParse(body.shippingAddress);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    // Fetch cart with product details
    const cart = await Cart.findOne({ user: user.id }).populate({
      path: "items.product",
      select: "name price discountedPrice stock isActive images",
    });

    if (!cart || cart.items.length === 0) {
      return NextResponse.json(
        { error: "Your cart is empty" },
        { status: 400 }
      );
    }

    // Validate stock for every item before creating order
    for (const item of cart.items) {
      if (!item.product || !item.product.isActive) {
        return NextResponse.json(
          { error: `A product in your cart is no longer available` },
          { status: 400 }
        );
      }
      if (item.product.stock < item.quantity) {
        return NextResponse.json(
          {
            error: `Insufficient stock for ${item.product.name}. Only ${item.product.stock} left.`,
          },
          { status: 400 }
        );
      }
    }

    // Calculate pricing
    const subtotal = cart.items.reduce((sum, item) => {
      const price = item.product.discountedPrice || item.product.price;
      return sum + price * item.quantity;
    }, 0);

    const shippingCharge = subtotal >= 999 ? 0 : 99;
    const total = subtotal + shippingCharge;

    // Create Razorpay order — amount in paise
    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(total * 100),
      currency: "INR",
      receipt: `virgo_${Date.now()}`,
      notes: {
        userId: user.id,
      },
    });

    return NextResponse.json({
      success: true,
      order: {
        razorpayOrderId: razorpayOrder.id,
        amount: total,
        currency: "INR",
        shippingAddress: parsed.data,
        pricing: {
          subtotal,
          shippingCharge,
          discount: 0,
          total,
        },
      },
    });
  } catch (err) {
    console.error("Create order error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}