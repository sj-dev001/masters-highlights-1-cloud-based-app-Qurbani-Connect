import { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about Qurbani Connect - the livestock marketplace platform connecting farmers and buyers for Eid.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">About Qurbani Connect</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Connecting farmers and buyers for Eid livestock and beyond
        </p>
      </div>

      <div className="mt-16 space-y-12">
        <section>
          <h2 className="text-2xl font-bold">Our Mission</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Qurbani Connect aims to solve the livestock accessibility and logistics challenges faced during Eid al-Adha. 
            We bridge the gap between urban buyers and rural farmers, making it easy to find, compare, and purchase 
            healthy livestock for sacrifice.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold">The Problem</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            During Eid al-Adha, many Muslims struggle to find healthy livestock, reach trusted farmers, 
            compare prices, verify quality, and arrange transportation. Farmers face limited market access 
            and lack digital visibility. Qurbani Connect solves these challenges.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold">Our Solution</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {[
              { title: "For Buyers", description: "Browse, compare, and purchase livestock from verified farmers with secure payments and delivery tracking." },
              { title: "For Farmers", description: "List your livestock, reach urban buyers, manage orders, and grow your business digitally." },
              { title: "For Transporters", description: "Register as a livestock transporter, receive delivery requests, and earn income." },
              { title: "For Everyone", description: "Trusted platform with verified users, secure transactions, and real-time communication." },
            ].map((item) => (
              <Card key={item.title}>
                <CardContent className="p-6">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold">Our Values</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { title: "Trust", description: "Every farmer and transporter is verified." },
              { title: "Accessibility", description: "Making livestock accessible to everyone." },
              { title: "Community", description: "Building a community of ethical livestock trading." },
            ].map((v) => (
              <Card key={v.title}>
                <CardContent className="p-4">
                  <h3 className="font-semibold">{v.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{v.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
