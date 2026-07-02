"use client";

import { useEffect, useState } from "react";

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    code: "",
    discountType: "percentage",
    discountValue: "",
    minOrderValue: "",
    maxDiscount: "",
    usageLimit: "",
    expiresAt: "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const fetchCoupons = async () => {
    const res = await fetch("/api/admin/coupons");
    const data = await res.json();
    if (data.success) setCoupons(data.coupons);
    setLoading(false);
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      code: form.code,
      discountType: form.discountType,
      discountValue: parseFloat(form.discountValue),
      minOrderValue: form.minOrderValue ? parseFloat(form.minOrderValue) : 0,
      maxDiscount: form.maxDiscount ? parseFloat(form.maxDiscount) : undefined,
      usageLimit: form.usageLimit ? parseInt(form.usageLimit) : undefined,
      expiresAt: form.expiresAt || undefined,
    };

    const res = await fetch("/api/admin/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (data.success) {
      setShowForm(false);
      setForm({
        code: "",
        discountType: "percentage",
        discountValue: "",
        minOrderValue: "",
        maxDiscount: "",
        usageLimit: "",
        expiresAt: "",
      });
      fetchCoupons();
    } else {
      setError(data.error);
    }

    setSaving(false);
  };

  const toggleActive = async (id, current) => {
    await fetch(`/api/admin/coupons/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !current }),
    });
    fetchCoupons();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this coupon permanently?")) return;
    await fetch(`/api/admin/coupons/${id}`, { method: "DELETE" });
    fetchCoupons();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1
          className="text-3xl font-normal text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Coupons
        </h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="liquid-glass rounded-full px-6 py-2.5 text-xs text-foreground hover:scale-[1.03] transition-transform"
        >
          {showForm ? "Cancel" : "+ New Coupon"}
        </button>
      </div>

      {/* Create form */}
      {showForm && (
        <form
          onSubmit={handleCreate}
          className="liquid-glass rounded-2xl p-6 mb-8"
        >
          <h2
            className="text-lg text-foreground mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            New Coupon
          </h2>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl mb-4">
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: "Code", key: "code", type: "text", required: true },
              { label: "Discount Value", key: "discountValue", type: "number", required: true },
              { label: "Min Order Value (₹)", key: "minOrderValue", type: "number" },
              { label: "Max Discount (₹)", key: "maxDiscount", type: "number" },
              { label: "Usage Limit", key: "usageLimit", type: "number" },
              { label: "Expires At", key: "expiresAt", type: "date" },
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
                  className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary transition-colors"
                />
              </div>
            ))}

            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
                Discount Type
              </label>
              <select
                value={form.discountType}
                onChange={(e) =>
                  setForm({ ...form, discountType: e.target.value })
                }
                className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary transition-colors"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed (₹)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="mt-6 liquid-glass rounded-full px-8 py-2.5 text-sm text-foreground hover:scale-[1.02] transition-transform disabled:opacity-50"
          >
            {saving ? "Creating..." : "Create Coupon"}
          </button>
        </form>
      )}

      {/* Coupons table */}
      <div className="liquid-glass rounded-2xl p-6">
        {loading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-12 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : coupons.length === 0 ? (
          <p className="text-sm text-muted-foreground">No coupons yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-muted-foreground uppercase tracking-widest border-b border-border">
                <th className="pb-3">Code</th>
                <th className="pb-3">Discount</th>
                <th className="pb-3">Min Order</th>
                <th className="pb-3">Used</th>
                <th className="pb-3">Expires</th>
                <th className="pb-3">Status</th>
                <th className="pb-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {coupons.map((coupon) => (
                <tr key={coupon._id}>
                  <td className="py-3 text-foreground font-medium">
                    {coupon.code}
                  </td>
                  <td className="py-3 text-muted-foreground">
                    {coupon.discountType === "percentage"
                      ? `${coupon.discountValue}%`
                      : `₹${coupon.discountValue}`}
                    {coupon.maxDiscount && (
                      <span className="text-xs ml-1">
                        (max ₹{coupon.maxDiscount})
                      </span>
                    )}
                  </td>
                  <td className="py-3 text-muted-foreground">
                    ₹{coupon.minOrderValue}
                  </td>
                  <td className="py-3 text-muted-foreground">
                    {coupon.usedCount}
                    {coupon.usageLimit && `/${coupon.usageLimit}`}
                  </td>
                  <td className="py-3 text-muted-foreground text-xs">
                    {coupon.expiresAt
                      ? new Date(coupon.expiresAt).toLocaleDateString("en-IN")
                      : "Never"}
                  </td>
                  <td className="py-3">
                    <button
                      onClick={() =>
                        toggleActive(coupon._id, coupon.isActive)
                      }
                      className={`text-xs px-3 py-1 rounded-full border ${
                        coupon.isActive
                          ? "border-green-500/30 text-green-400"
                          : "border-red-500/30 text-red-400"
                      }`}
                    >
                      {coupon.isActive ? "Active" : "Inactive"}
                    </button>
                  </td>
                  <td className="py-3">
                    <button
                      onClick={() => handleDelete(coupon._id)}
                      className="text-xs text-red-400 hover:text-red-300 transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}