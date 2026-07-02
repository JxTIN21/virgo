import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Order from "@/models/Order";
import { requireAuth } from "@/lib/authGuard";

export async function GET(request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  try {
    await connectDB();

    const orders = await Order.find({ user: user.id })
      .sort({ createdAt: -1 })
      .select("-__v -payment.razorpaySignature");

    return NextResponse.json({ success: true, orders });
  } catch (err) {
    console.error("Get orders error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}