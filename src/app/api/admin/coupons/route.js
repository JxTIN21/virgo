import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Coupon from "@/models/Coupon";
import { requireAdmin } from "@/lib/authGuard";
import { z } from "zod";

const couponSchema = z.object({
  code: z.string().min(3).max(20),
  discountType: z.enum(["percentage", "fixed"]),
  discountValue: z.number().positive(),
  minOrderValue: z.number().min(0).optional(),
  maxDiscount: z.number().positive().optional(),
  usageLimit: z.number().int().positive().optional(),
  expiresAt: z.string().optional(),
});

export async function GET(request) {
  const { user, error } = await requireAdmin(request);
  if (error) return error;

  try {
    await connectDB();
    const coupons = await Coupon.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, coupons });
  } catch (err) {
    console.error("Get coupons error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const { user, error } = await requireAdmin(request);
  if (error) return error;

  try {
    await connectDB();
    const body = await request.json();

    const parsed = couponSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    const existing = await Coupon.findOne({
      code: parsed.data.code.toUpperCase(),
    });
    if (existing) {
      return NextResponse.json(
        { error: "Coupon code already exists" },
        { status: 409 }
      );
    }

    const coupon = await Coupon.create({
      ...parsed.data,
      code: parsed.data.code.toUpperCase(),
    });

    return NextResponse.json({ success: true, coupon }, { status: 201 });
  } catch (err) {
    console.error("Create coupon error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}