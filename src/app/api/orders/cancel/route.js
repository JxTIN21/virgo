import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Order from "@/models/Order";
import Product from "@/models/Product";
import { requireAuth } from "@/lib/authGuard";

export async function POST(request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  try {
    await connectDB();

    const { orderId } = await request.json();

    if (!orderId) {
      return NextResponse.json(
        { error: "Order ID is required" },
        { status: 400 }
      );
    }

    const order = await Order.findOne({ orderId, user: user.id });

    if (!order) {
      return NextResponse.json(
        { error: "Order not found" },
        { status: 404 }
      );
    }

    // Only allow cancellation if order is still processing or packed
    const cancellableStatuses = ["processing", "packed"];
    if (!cancellableStatuses.includes(order.shipping.status)) {
      return NextResponse.json(
        {
          error: `Order cannot be cancelled — it is already ${order.shipping.status}`,
        },
        { status: 400 }
      );
    }

    // Restore stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity },
      });
    }

    // Update order status
    order.shipping.status = "cancelled";
    order.payment.status =
      order.payment.method === "cod" ? "pending" : "refunded";
    await order.save();

    return NextResponse.json({
      success: true,
      message: "Order cancelled successfully",
    });
  } catch (err) {
    console.error("Cancel order error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}