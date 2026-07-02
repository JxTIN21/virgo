"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  LogOut,
  Tag,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { label: "Coupons", href: "/admin/coupons", icon: Tag },
];

export default function AdminLayout({ children }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      router.push("/login");
    }
  }, [user, loading]);

  if (loading || !user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground text-sm">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile warning */}
      <div className="md:hidden fixed inset-0 bg-background z-50 flex items-center justify-center p-6">
        <div className="text-center">
          <p
            className="text-2xl text-foreground mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Desktop Only
          </p>
          <p className="text-sm text-muted-foreground">
            The admin panel is designed for desktop use. Please open on a larger
            screen.
          </p>
        </div>
      </div>
      {/* Sidebar */}
      <aside className="w-60 border-r border-border flex flex-col fixed top-0 left-0 h-screen">
        <div className="px-6 py-8 border-b border-border">
          <Link href="/">
            <span
              className="text-xl text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Virgo<sup className="text-xs">®</sup>
            </span>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-0.5">
              Admin Panel
            </p>
          </Link>
        </div>

        <nav className="flex flex-col gap-1 p-4 flex-1">
          {navItems.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <div className="px-3 py-2 mb-2">
            <p className="text-xs text-muted-foreground">Signed in as</p>
            <p className="text-sm text-foreground truncate">{user.name}</p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-red-400 transition-colors w-full"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-60 flex-1 p-8 min-h-screen">{children}</main>
    </div>
  );
}