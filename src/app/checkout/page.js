"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { getPincodeDetails } from "@/lib/pincode";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart } = useCart();
  const { user } = useAuth();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("razorpay");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [saveAddress, setSaveAddress] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [coupon, setCoupon] = useState(null);
  const [couponError, setCouponError] = useState(null);
  const [couponLoading, setCouponLoading] = useState(false);


  useEffect(() => {
    if (!user) {
      router.push("/login?redirect=/checkout");
      return;
    }
    if (user.name) setForm((f) => ({ ...f, name: user.name }));
    if (user.phone) setForm((f) => ({ ...f, phone: user.phone }));
  }, [user]);

  useEffect(() => {
    if (user) {
      fetch("/api/user/addresses")
        .then((r) => r.json())
        .then((data) => {
          if (data.success) setSavedAddresses(data.addresses);
        });
    }
  }, [user]);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  const items = cart?.items || [];

  const subtotal = items.reduce((sum, item) => {
    const price =
      item.product?.discountedPrice || item.product?.price || item.priceAtAdd;
    return sum + price * item.quantity;
  }, 0);

  const shippingCharge = subtotal >= 999 ? 0 : 99;
  const discount = coupon?.discount || 0;
  const total = subtotal + shippingCharge - discount;

  const handlePincodeChange = async (pincode) => {
    setForm({ ...form, pincode });
    if (pincode.length === 6) {
      try {
        const res = await fetch(`/api/pincode?pincode=${pincode}`);
        const data = await res.json();
        if (data.success) {
          setForm((f) => ({
            ...f,
            pincode,
            city: data.city,
            state: data.state,
          }));
        }
      } catch (e) {
        console.log("Pincode error:", e);
      }
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (paymentMethod === "cod") {
      try {
        const res = await fetch("/api/orders/cod", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            shippingAddress: form,
            pricing: {
              subtotal,
              shippingCharge,
              discount,
              total,
              couponCode: coupon?.code || null,
            },
          }),
        });

        const data = await res.json();

        if (data.success) {
          if (saveAddress && user) {
            fetch("/api/user/addresses", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                label: "Home",
                line1: form.line1,
                line2: form.line2,
                city: form.city,
                state: form.state,
                pincode: form.pincode,
              }),
            }).catch(console.error);
          }
          await clearCart();
          router.push(`/orders?success=true&orderId=${data.orderId}`);
        } else {
          setError(data.error || "Failed to place order");
          setLoading(false);
        }
      } catch (err) {
        console.error("COD error:", err);
        setError("Something went wrong. Please try again.");
        setLoading(false);
      }
      return;
    }

    // Razorpay flow
    try {
      const createRes = await fetch("/api/orders/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shippingAddress: form }),
      });

      const createData = await createRes.json();

      if (!createData.success) {
        setError(createData.error || "Failed to create order");
        setLoading(false);
        return;
      }

      const { razorpayOrderId, amount } = createData.order;

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: amount * 100,
        currency: "INR",
        name: "Virgo",
        description: "The Earthy Purity",
        order_id: razorpayOrderId,
        handler: async (response) => {
          const verifyRes = await fetch("/api/orders/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              shippingAddress: form,
              pricing: {
                subtotal,
                shippingCharge,
                discount,
                total,
                couponCode: coupon?.code || null,
              },
            }),
          });

          const verifyData = await verifyRes.json();

          if (verifyData.success) {
            if (saveAddress && user) {
              fetch("/api/user/addresses", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  label: "Home",
                  line1: form.line1,
                  line2: form.line2,
                  city: form.city,
                  state: form.state,
                  pincode: form.pincode,
                }),
              }).catch(console.error);
            }
            await clearCart();
            router.push(`/orders?success=true&orderId=${verifyData.orderId}`);
          } else {
            setError("Payment verification failed. Contact support.");
          }
        },
        prefill: {
          name: form.name,
          contact: form.phone,
        },
        theme: {
          color: "#c9a96e",
          backdrop_color: "rgba(0,0,0,0.85)",
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Checkout error:", err);
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  if (!user || items.length === 0) {
    return (
      <>
        <Navbar />
        <main className="max-w-7xl mx-auto px-6 pt-32 pb-24 text-center">
          <p className="text-muted-foreground text-sm">
            {!user ? "Please sign in to checkout." : "Your cart is empty."}
          </p>
        </main>
      </>
    );
  }

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponError(null);
    setCouponLoading(true);

    const res = await fetch("/api/coupons/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: couponCode, subtotal }),
    });

    const data = await res.json();

    if (data.success) {
      setCoupon(data.coupon);
    } else {
      setCouponError(data.error);
      setCoupon(null);
    }
    setCouponLoading(false);
  }

  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-6 pt-32 pb-24">
        <h1
          className="text-4xl md:text-5xl font-normal text-foreground mb-12"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Checkout
        </h1>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl mb-8">
            {error}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-12">
          {/* Shipping form */}
          <form
            onSubmit={handlePlaceOrder}
            className="md:col-span-2 flex flex-col gap-4"
          >
            <h2
              className="text-xl text-foreground mb-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Shipping Address
            </h2>

            {savedAddresses.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xs text-muted-foreground uppercase tracking-widest mb-3">
                  Saved Addresses
                </h3>
                <div className="flex flex-col gap-2">
                  {savedAddresses.map((addr) => (
                    <button
                      key={addr._id}
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          line1: addr.line1,
                          line2: addr.line2 || "",
                          city: addr.city,
                          state: addr.state,
                          pincode: addr.pincode,
                        })
                      }
                      className="text-left border border-border rounded-xl px-4 py-3 hover:border-primary/30 transition-colors"
                    >
                      <p className="text-xs text-primary mb-1">{addr.label}</p>
                      <p className="text-sm text-muted-foreground">
                        {addr.line1}, {addr.city}, {addr.state} - {addr.pincode}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {[
              { label: "Full Name", key: "name", type: "text", required: true },
              { label: "Phone", key: "phone", type: "tel", required: true },
              {
                label: "Address Line 1",
                key: "line1",
                type: "text",
                required: true,
              },
              {
                label: "Address Line 2 (optional)",
                key: "line2",
                type: "text",
                required: false,
              },
            ].map(({ label, key, type, required }) => (
              <div key={key}>
                <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                  {label}
                </label>
                <input
                  type={type}
                  required={required}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
                />
              </div>
            ))}

            {/* Pincode with auto-fill */}
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                Pincode
              </label>
              <input
                type="text"
                required
                maxLength={6}
                value={form.pincode}
                onChange={(e) => handlePincodeChange(e.target.value)}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
                placeholder="Enter 6-digit pincode"
              />
            </div>

            {/* City and State — auto-filled */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                  City
                </label>
                <input
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
                  placeholder="Auto-filled"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                  State
                </label>
                <input
                  type="text"
                  required
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
                  placeholder="Auto-filled"
                />
              </div>
            </div>

            {user && (
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={saveAddress}
                  onChange={(e) => setSaveAddress(e.target.checked)}
                  className="accent-primary"
                />
                <span className="text-sm text-muted-foreground">
                  Save this address for future orders
                </span>
              </label>
            )}
            {/* Coupon */}
            <div className="border-t border-border pt-6 mt-2">
              <h3 className="text-xs text-muted-foreground uppercase tracking-widest mb-3">
                Coupon Code
              </h3>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  placeholder="Enter coupon code"
                  className="flex-1 bg-muted border border-border rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  disabled={couponLoading}
                  className="liquid-glass rounded-xl px-5 py-3 text-sm text-foreground hover:scale-[1.02] transition-transform disabled:opacity-50"
                >
                  {couponLoading ? "..." : "Apply"}
                </button>
              </div>
              {couponError && (
                <p className="text-xs text-red-400 mt-2">{couponError}</p>
              )}
              {coupon && (
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-green-400">
                    ✓ {coupon.code} applied — ₹{coupon.discount} off
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCoupon(null);
                      setCouponCode("");
                    }}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* Payment method */}
            <div className="border-t border-border pt-6 mt-2">
              <h3 className="text-sm text-foreground mb-4 uppercase tracking-widest">
                Payment Method
              </h3>
              <div className="flex flex-col gap-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="razorpay"
                    checked={paymentMethod === "razorpay"}
                    onChange={() => setPaymentMethod("razorpay")}
                    className="accent-primary"
                  />
                  <span className="text-sm text-foreground">
                    Online Payment (UPI / Card / Net Banking / Wallet)
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="accent-primary"
                  />
                  <span className="text-sm text-foreground">
                    Cash on Delivery
                  </span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full liquid-glass rounded-full py-4 text-sm text-foreground hover:scale-[1.02] transition-transform mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading
                ? "Processing..."
                : paymentMethod === "cod"
                  ? `Place Order — ₹${total} (Pay on Delivery)`
                  : `Pay Now — ₹${total}`}
            </button>
          </form>

          {/* Order summary */}
          <div className="md:col-span-1">
            <div className="liquid-glass rounded-2xl p-6 sticky top-28">
              <h2
                className="text-xl text-foreground mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Order Summary
              </h2>

              <div className="flex flex-col gap-3 mb-6">
                {items.map((item) => {
                  const price =
                    item.product?.discountedPrice ||
                    item.product?.price ||
                    item.priceAtAdd;
                  return (
                    <div
                      key={item._id}
                      className="flex justify-between text-sm"
                    >
                      <span className="text-muted-foreground">
                        {item.product?.name} × {item.quantity}
                      </span>
                      <span className="text-foreground">
                        ₹{price * item.quantity}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-border pt-4 flex flex-col gap-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-foreground">
                    {shippingCharge === 0 ? "Free" : `₹${shippingCharge}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Discount</span>
                    <span className="text-green-400">−₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between font-medium pt-2 border-t border-border">
                  <span className="text-foreground">Total</span>
                  <span className="text-foreground">₹{total}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
