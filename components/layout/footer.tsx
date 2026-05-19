import Link from "next/link";

const footerLinks = {
  marketplace: {
    title: "Marketplace",
    links: [
      { label: "Browse Goats", href: "/marketplace?category=goat" },
      { label: "Browse Cows", href: "/marketplace?category=cow" },
      { label: "Browse Camels", href: "/marketplace?category=camel" },
      { label: "Browse Sheep", href: "/marketplace?category=sheep" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "How It Works", href: "/#how-it-works" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  support: {
    title: "Support",
    links: [
      { label: "Help Center", href: "/contact" },
      { label: "Terms of Service", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Safety Tips", href: "#" },
    ],
  },
};

export function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-lg font-semibold text-primary">Qurbani Connect</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Connecting farmers and buyers for Eid livestock and beyond.
            </p>
          </div>
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h4 className="text-sm font-semibold">{section.title}</h4>
              <ul className="mt-3 space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Qurbani Connect. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
