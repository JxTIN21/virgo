import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Order from "@/models/Order";
import { requireAdmin } from "@/lib/authGuard";
import { sendWhatsAppNotification } from "@/lib/whatsapp";

export async function GET(request, { params }) {
  const { user, error } = await requireAdmin();
  if (error) return error;

  try {
    await connectDB();

    const { id } = await params;

    const order = await Order.findById(id)
      .populate("user", "name email phone")
      .select("-__v -payment.razorpaySignature");

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, order });
  } catch (err) {
    console.error("Get order error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}

export async function PATCH(request, { params }) {
  const { user, error } = await requireAdmin();
  if (error) return error;

  try {
    await connectDB();

    const { id } = await params;
    const { action, shippingStatus, trackingId, trackingUrl } =
      await request.json();

    const order = await Order.findById(id).populate("user", "name email phone");

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // Action: dispatch — creates Delhivery shipment
    if (action === "dispatch") {
      order.shipping.trackingId = trackingId || "";
      order.shipping.trackingUrl = trackingUrl || "";
      order.shipping.status = "dispatched";
      order.shipping.dispatchedAt = new Date();

      await order.save();

      await sendDispatchWhatsApp(order).catch((err) =>
        console.error("Dispatch WhatsApp failed:", err),
      );

      return NextResponse.json({
        success: true,
        message: "Order marked as dispatched",
      });
    }

    // Action: update shipping status manually
    if (shippingStatus) {
      const validStatuses = [
        "processing",
        "packed",
        "dispatched",
        "in-transit",
        "delivered",
        "returned",
        "cancelled",
      ];

      if (!validStatuses.includes(shippingStatus)) {
        return NextResponse.json(
          { error: "Invalid shipping status" },
          { status: 400 },
        );
      }

      order.shipping.status = shippingStatus;

      if (shippingStatus === "delivered") {
        order.shipping.deliveredAt = new Date();
      }

      await order.save();

      return NextResponse.json({
        success: true,
        message: `Order status updated to ${shippingStatus}`,
      });
    }

    return NextResponse.json(
      { error: "No valid action provided" },
      { status: 400 },
    );
  } catch (err) {
    console.error("Update order error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}

async function sendDispatchWhatsApp(order) {
  const accountSid = process.env.WHATSAPP_ACCOUNT_SID;
  const authToken = process.env.WHATSAPP_AUTH_TOKEN;
  const from = process.env.WHATSAPP_FROM;

  if (!accountSid || !authToken || !from) return;

  const to = `whatsapp:${order.shippingAddress.phone}`;

  const message = `
🚚 *Virgo — Your Order is Dispatched!*

Hi ${order.shippingAddress.name},

Your order *${order.orderId}* is on its way!

*Tracking Waybill:* ${order.shipping.delhiveryWaybill}
*Track here:* ${order.shipping.trackingUrl}

Estimated delivery: 3-5 business days 🌿

— Team Virgo
`.trim();

  const url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;

  const body = new URLSearchParams({
    From: from,
    To: to,
    Body: message,
  });

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization:
        "Basic " + Buffer.from(`${accountSid}:${authToken}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(`WhatsApp dispatch notification failed: ${err.message}`);
  }
}
