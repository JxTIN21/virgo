import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Order from "@/models/Order";
import Cart from "@/models/Cart";
import Product from "@/models/Product";
import { requireAuth } from "@/lib/authGuard";
import { sendWhatsAppNotification } from "@/lib/whatsapp";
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

function generateOrderId() {
  return `VRG-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

export async function POST(request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  try {
    await connectDB();

    const { shippingAddress, pricing } = await request.json();

    const parsed = addressSchema.safeParse(shippingAddress);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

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

    // Validate stock
    for (const item of cart.items) {
      if (!item.product || !item.product.isActive) {
        return NextResponse.json(
          { error: "A product in your cart is no longer available" },
          { status: 400 }
        );
      }
      if (item.product.stock < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${item.product.name}` },
          { status: 400 }
        );
      }
    }

    const orderItems = [];

    for (const item of cart.items) {
      orderItems.push({
        product: item.product._id,
        name: item.product.name,
        image: item.product.images?.[0]?.url || "",
        price: item.product.discountedPrice || item.product.price,
        quantity: item.quantity,
      });

      await Product.findByIdAndUpdate(item.product._id, {
        $inc: { stock: -item.quantity },
      });
    }

    // Calculate estimated delivery — 5-7 business days
    const estimatedDelivery = new Date();
    estimatedDelivery.setDate(estimatedDelivery.getDate() + 7);
    // Skip weekends
    if (estimatedDelivery.getDay() === 0) estimatedDelivery.setDate(estimatedDelivery.getDate() + 1);
    if (estimatedDelivery.getDay() === 6) estimatedDelivery.setDate(estimatedDelivery.getDate() + 2);

    const order = await Order.create({
      orderId: generateOrderId(),
      user: user.id,
      items: orderItems,
      shippingAddress,
      pricing,
      payment: {
        method: "cod",
        status: "pending",
      },
      shipping: {
        status: "processing",
        estimatedDelivery,
      },
    });

    // Increment coupon usage if used
    if (pricing.discount > 0 && pricing.couponCode) {
      await Coupon.findByIdAndUpdate(
        { code: pricing.couponCode },
        { $inc: { usedCount: 1 } }
      ).catch(console.error);
    }

    await Cart.findOneAndDelete({ user: user.id });

    sendWhatsAppNotification(order).catch((err) =>
      console.error("WhatsApp notification failed:", err)
    );

    return NextResponse.json({
      success: true,
      orderId: order.orderId,
      message: "Order placed successfully",
    });
  } catch (err) {
    console.error("COD order error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}