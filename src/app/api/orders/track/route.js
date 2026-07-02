import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Order from "@/models/Order";
import { requireAuth } from "@/lib/authGuard";
import { trackShipment } from "@/lib/delhivery";

export async function GET(request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const orderId = searchParams.get("orderId");

    if (!orderId) {
      return NextResponse.json(
        { error: "orderId is required" },
        { status: 400 }
      );
    }

    const order = await Order.findOne({
      orderId,
      user: user.id,
    }).select(
      "orderId shipping pricing items shippingAddress payment createdAt",
    );

    if (!order) {
      return NextResponse.json(
        { error: "Order not found" },
        { status: 404 }
      );
    }

    let liveTracking = null;

    if (order.shipping.delhiveryWaybill) {
      liveTracking = await trackShipment(
        order.shipping.delhiveryWaybill
      ).catch(() => null); // fail silently if Delhivery is down
    }

    return NextResponse.json({
      success: true,
      order,
      liveTracking,
    });
  } catch (err) {
    console.error("Track order error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}