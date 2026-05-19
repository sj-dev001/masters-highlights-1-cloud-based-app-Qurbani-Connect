"use client";

import { motion } from "framer-motion";
import { Search, Handshake, Truck, CreditCard } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Browse Listings",
    description: "Explore a wide range of livestock from verified farmers in your area.",
  },
  {
    icon: Handshake,
    title: "Connect & Negotiate",
    description: "Chat directly with farmers to discuss pricing, health records, and more.",
  },
  {
    icon: CreditCard,
    title: "Secure Payment",
    description: "Pay securely through our platform with Stripe or M-Pesa.",
  },
  {
    icon: Truck,
    title: "Arrange Delivery",
    description: "Book transportation and track your livestock delivery in real-time.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How It Works</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Get your Qurbani livestock in four simple steps
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <step.icon className="h-8 w-8 text-primary" />
              </div>
              <div className="mt-4 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {index + 1}
              </div>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
