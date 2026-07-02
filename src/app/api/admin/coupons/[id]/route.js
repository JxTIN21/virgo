import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Coupon from "@/models/Coupon";
import { requireAdmin } from "@/lib/authGuard";

export async function PATCH(request, { params }) {
  const { user, error } = await requireAdmin(request);
  if (error) return error;

  try {
    await connectDB();
    const { id } = await params;
    const body = await request.json();

    const coupon = await Coupon.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true }
    );

    if (!coupon) {
      return NextResponse.json(
        { error: "Coupon not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, coupon });
  } catch (err) {
    console.error("Update coupon error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  const { user, error } = await requireAdmin(request);
  if (error) return error;

  try {
    await connectDB();
    const { id } = await params;
    await Coupon.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete coupon error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}