import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Product from "@/models/Product";
import { requireAdmin } from "@/lib/authGuard";

export async function GET(request, { params }) {
  const { user, error } = await requireAdmin();
  if (error) return error;

  try {
    await connectDB();
    const { id } = await params;
    const product = await Product.findById(id);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, product });
  } catch (err) {
    console.error("Get product error:", err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  const { user, error } = await requireAdmin();
  if (error) return error;

  try {
    await connectDB();

    const { id } = await params;
    const body = await request.json();

    // Whitelist allowed fields — never pass raw body to DB
    const allowedFields = [
      "name",
      "slug",
      "description",
      "shortDescription",
      "price",
      "discountedPrice",
      "category",
      "images",
      "stock",
      "weight",
      "dimensions",
      "scent",
      "burnTime",
      "tags",
      "isFeatured",
      "isActive",
    ];

    const sanitized = {};
    for (const key of allowedFields) {
      if (body[key] !== undefined) sanitized[key] = body[key];
    }

    const product = await Product.findByIdAndUpdate(
      id,
      { $set: sanitized },
      { new: true, runValidators: true },
    );

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, product });
  } catch (err) {
    console.error("Update product error:", err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const { user, error } = await requireAdmin();
  if (error) return error;

  try {
    await connectDB();

    const { id } = await params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: "Product permanently deleted",
    });
  } catch (err) {
    console.error("Delete product error:", err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}