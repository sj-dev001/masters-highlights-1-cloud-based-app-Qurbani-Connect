import { Shield, Users, Package, Star } from "lucide-react";

const indicators = [
  { icon: Users, label: "Active Users", value: "500+" },
  { icon: Package, label: "Livestock Listed", value: "1,000+" },
  { icon: Shield, label: "Verified Farmers", value: "100+" },
  { icon: Star, label: "Happy Customers", value: "95%" },
];

export function TrustIndicators() {
  return (
    <section className="border-y py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {indicators.map((item) => (
            <div key={item.label} className="flex flex-col items-center text-center">
              <item.icon className="h-8 w-8 text-primary" />
              <p className="mt-2 text-2xl font-bold">{item.value}</p>
              <p className="text-sm text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
