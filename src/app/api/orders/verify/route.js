import { NextResponse } from "next/server";
import crypto from "crypto";
import connectDB from "@/lib/db";
import Order from "@/models/Order";
import Cart from "@/models/Cart";
import Product from "@/models/Product";
import { requireAuth } from "@/lib/authGuard";
import { sendWhatsAppNotification } from "@/lib/whatsapp";

function generateOrderId() {
  return `VRG-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

export async function POST(request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  try {
    await connectDB();

    const {
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      shippingAddress,
      pricing,
    } = await request.json();

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return NextResponse.json(
        { error: "Payment details are incomplete" },
        { status: 400 },
      );
    }

    // Verify signature — this is the critical security step
    const body = razorpayOrderId + "|" + razorpayPaymentId;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpaySignature) {
      return NextResponse.json(
        { error: "Payment verification failed" },
        { status: 400 },
      );
    }

    // Fetch cart
    const cart = await Cart.findOne({ user: user.id }).populate({
      path: "items.product",
      select: "name price discountedPrice stock images",
    });

    if (!cart || cart.items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    // Build order items and decrement stock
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
    if (estimatedDelivery.getDay() === 0)
      estimatedDelivery.setDate(estimatedDelivery.getDate() + 1);
    if (estimatedDelivery.getDay() === 6)
      estimatedDelivery.setDate(estimatedDelivery.getDate() + 2);

    // Save order to DB
    const order = await Order.create({
      orderId: generateOrderId(),
      user: user.id,
      items: orderItems,
      shippingAddress,
      pricing,
      payment: {
        method: "razorpay",
        razorpayOrderId,
        razorpayPaymentId,
        razorpaySignature,
        status: "paid",
        paidAt: new Date(),
      },
      shipping: {
        status: "processing",
        estimatedDelivery,
      },
    });

    // Clear cart after successful order
    await Cart.findOneAndDelete({ user: user.id });

    // Send WhatsApp notification (non-blocking)
    sendWhatsAppNotification(order).catch((err) =>
      console.error("WhatsApp notification failed:", err),
    );

    return NextResponse.json({
      success: true,
      orderId: order.orderId,
      message: "Order placed successfully",
    });
  } catch (err) {
    console.error("Verify order error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}
