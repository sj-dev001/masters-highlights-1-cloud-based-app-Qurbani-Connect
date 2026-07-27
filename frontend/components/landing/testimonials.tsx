"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Hassan",
    role: "Buyer, Nairobi",
    content: "Qurbani Connect made it so easy to find a healthy goat for Eid. I could compare prices and chat directly with the farmer. Highly recommended!",
  },
  {
    name: "Fatima Omondi",
    role: "Farmer, Kisumu",
    content: "As a farmer, this platform has transformed my business. I can now reach buyers across the country and get fair prices for my livestock.",
  },
  {
    name: "Abdulrahman Ali",
    role: "Buyer, Mombasa",
    content: "The delivery tracking feature gave me peace of mind. My cow arrived healthy and on time. Will definitely use again next Eid.",
  },
];

export function Testimonials() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What Our Users Say</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Trusted by farmers and buyers across Kenya
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative rounded-xl border bg-card p-6"
            >
              <Quote className="h-8 w-8 text-primary/20" />
              <p className="mt-4 text-sm text-muted-foreground">{testimonial.content}</p>
              <div className="mt-6 border-t pt-4">
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
