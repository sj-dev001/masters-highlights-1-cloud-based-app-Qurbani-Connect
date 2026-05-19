import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-primary to-primary/80 p-12 text-center text-primary-foreground">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to Find Your Qurbani Livestock?
          </h2>
          <p className="mt-4 text-lg opacity-90">
            Join hundreds of farmers and buyers already using Qurbani Connect.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/marketplace">
              <Button size="lg" variant="secondary">
                Start Browsing
              </Button>
            </Link>
            <Link href="/sign-up">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
              >
                Create Account
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
