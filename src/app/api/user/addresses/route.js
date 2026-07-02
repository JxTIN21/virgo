import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { requireAuth } from "@/lib/authGuard";
import { z } from "zod";

const addressSchema = z.object({
  label: z.string().min(1),
  line1: z.string().min(5),
  line2: z.string().optional(),
  city: z.string().min(2),
  state: z.string().min(2),
  pincode: z.string().length(6),
  isDefault: z.boolean().optional(),
});

export async function GET(request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  await connectDB();
  const userData = await User.findById(user.id).select("addresses");
  return NextResponse.json({ success: true, addresses: userData.addresses });
}

export async function POST(request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  const body = await request.json();
  const parsed = addressSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0].message },
      { status: 400 }
    );
  }

  await connectDB();

  const userData = await User.findById(user.id);

  if (parsed.data.isDefault) {
    userData.addresses.forEach((a) => (a.isDefault = false));
  }

  userData.addresses.push(parsed.data);
  await userData.save();

  return NextResponse.json({
    success: true,
    addresses: userData.addresses,
  });
}

export async function DELETE(request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  const { searchParams } = new URL(request.url);
  const addressId = searchParams.get("id");

  await connectDB();

  await User.findByIdAndUpdate(user.id, {
    $pull: { addresses: { _id: addressId } },
  });

  return NextResponse.json({ success: true });
}