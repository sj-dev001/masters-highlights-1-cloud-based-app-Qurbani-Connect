"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How do I buy livestock on Qurbani Connect?",
    answer: "Simply browse the marketplace, filter by your preferences, and connect with the farmer. You can negotiate pricing, arrange payment, and book delivery — all through our platform.",
  },
  {
    question: "Are the farmers verified?",
    answer: "Yes, we verify all farmers on our platform to ensure they are legitimate livestock sellers. We check their credentials and farm details before activating their accounts.",
  },
  {
    question: "What payment methods are accepted?",
    answer: "We accept payments via Stripe (credit/debit cards) and M-Pesa, Kenya's leading mobile money service.",
  },
  {
    question: "How is delivery arranged?",
    answer: "After purchase, you can request delivery through our transportation module. We connect you with trusted transporters who specialize in livestock delivery.",
  },
  {
    question: "Can I return the animal if I'm not satisfied?",
    answer: "Returns are handled directly between buyers and farmers. We recommend inspecting the animal thoroughly before completing the purchase and using our secure payment system.",
  },
  {
    question: "Is there a mobile app available?",
    answer: "Currently, Qurbani Connect is available as a web application optimized for mobile browsers. A native mobile app is in development.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 bg-muted/30">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to know about Qurbani Connect
          </p>
        </div>
        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="rounded-lg border bg-card">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-medium">{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 text-sm text-muted-foreground">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
