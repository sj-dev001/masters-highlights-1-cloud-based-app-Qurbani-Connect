"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Search, Shield, Truck } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center rounded-full border bg-primary/10 px-3 py-1 text-sm text-primary">
              Eid al-Adha Made Easy
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Connecting Farmers & Buyers for{" "}
              <span className="text-primary">Eid Livestock</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Browse healthy livestock from trusted farmers. Compare prices, verify quality, and arrange delivery — all in one platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/marketplace">
                <Button size="lg" className="gap-2">
                  <Search className="h-4 w-4" />
                  Browse Livestock
                </Button>
              </Link>
              <Link href="/dashboard/farmer/listings/new">
                <Button variant="outline" size="lg">
                  List Your Animals
                </Button>
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-6">
              {[
                { icon: Search, label: "Browse & Compare" },
                { icon: Shield, label: "Verified Farmers" },
                { icon: Truck, label: "Safe Delivery" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <p className="mt-2 text-xs font-medium">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 p-8">
              <div className="grid h-full grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="h-24 rounded-xl bg-white/80 shadow-sm dark:bg-gray-800/80" />
                  <div className="h-32 rounded-xl bg-white/60 shadow-sm dark:bg-gray-800/60" />
                </div>
                <div className="space-y-4 pt-8">
                  <div className="h-32 rounded-xl bg-white/60 shadow-sm dark:bg-gray-800/60" />
                  <div className="h-24 rounded-xl bg-white/80 shadow-sm dark:bg-gray-800/80" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
