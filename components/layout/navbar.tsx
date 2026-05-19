"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import { useUIStore } from "@/store/ui-store";
import { Menu, ShoppingCart, X } from "lucide-react";

const ClerkAuth = dynamic(() => import("./clerk-auth"), { ssr: false });

const navLinks = [
  { label: "Marketplace", href: "/marketplace" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const dashboardLinks: Record<string, { label: string; href: string }[]> = {
  buyer: [
    { label: "Dashboard", href: "/dashboard/buyer" },
    { label: "Orders", href: "/orders" },
    { label: "Wishlist", href: "/wishlist" },
  ],
  farmer: [
    { label: "Dashboard", href: "/dashboard/farmer" },
    { label: "My Listings", href: "/dashboard/farmer/listings" },
    { label: "Orders", href: "/dashboard/farmer/orders" },
    { label: "Analytics", href: "/dashboard/farmer/analytics" },
  ],
  admin: [
    { label: "Dashboard", href: "/dashboard/admin" },
    { label: "Users", href: "/dashboard/admin/users" },
    { label: "Listings", href: "/dashboard/admin/listings" },
    { label: "Orders", href: "/dashboard/admin/orders" },
  ],
  transporter: [
    { label: "Dashboard", href: "/dashboard/transporter" },
    { label: "Deliveries", href: "/dashboard/transporter/deliveries" },
  ],
};

export function Navbar() {
  const cartItems = useCartStore((s) => s.items.length);
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useUIStore();

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2" onClick={closeMobileMenu}>
          <span className="text-xl font-bold text-primary">Qurbani Connect</span>
        </Link>

        <div className="hidden md:flex md:items-center md:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link href="/cart" className="relative">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5" />
              {cartItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {cartItems}
                </span>
              )}
            </Button>
          </Link>

          <ClerkAuth dashboardLinks={dashboardLinks} />

          <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t md:hidden">
          <div className="space-y-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent"
                onClick={closeMobileMenu}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
