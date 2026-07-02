import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Cart from "@/models/Cart";
import Product from "@/models/Product";
import { requireAuth } from "@/lib/authGuard";

// GET — fetch current user's cart
export async function GET(request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  try {
    await connectDB();

    const cart = await Cart.findOne({ user: user.id }).populate({
      path: "items.product",
      select: "name slug images price discountedPrice stock isActive",
    });

    if (!cart) {
      return NextResponse.json({ success: true, cart: { items: [] } });
    }

    // Filter out deactivated products silently
    cart.items = cart.items.filter((item) => item.product?.isActive);

    return NextResponse.json({ success: true, cart });
  } catch (err) {
    console.error("Get cart error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

// POST — add item to cart
export async function POST(request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  try {
    await connectDB();

    const { productId, quantity = 1 } = await request.json();

    if (!productId) {
      return NextResponse.json(
        { error: "productId is required" },
        { status: 400 }
      );
    }

    if (quantity < 1) {
      return NextResponse.json(
        { error: "Quantity must be at least 1" },
        { status: 400 }
      );
    }

    const product = await Product.findById(productId);

    if (!product || !product.isActive) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    if (product.stock < quantity) {
      return NextResponse.json(
        { error: "Insufficient stock" },
        { status: 400 }
      );
    }

    let cart = await Cart.findOne({ user: user.id });

    if (!cart) {
      cart = new Cart({ user: user.id, items: [] });
    }

    const existingIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (existingIndex > -1) {
      const newQty = cart.items[existingIndex].quantity + quantity;

      if (newQty > product.stock) {
        return NextResponse.json(
          { error: "Not enough stock available" },
          { status: 400 }
        );
      }

      cart.items[existingIndex].quantity = newQty;
      cart.items[existingIndex].priceAtAdd =
        product.discountedPrice || product.price;
    } else {
      cart.items.push({
        product: productId,
        quantity,
        priceAtAdd: product.discountedPrice || product.price,
      });
    }

    await cart.save();

    return NextResponse.json({ success: true, cart });
  } catch (err) {
    console.error("Add to cart error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

// DELETE — clear entire cart
export async function DELETE(request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  try {
    await connectDB();

    await Cart.findOneAndDelete({ user: user.id });

    return NextResponse.json({
      success: true,
      message: "Cart cleared",
    });
  } catch (err) {
    console.error("Clear cart error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}