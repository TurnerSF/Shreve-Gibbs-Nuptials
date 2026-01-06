import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/info", label: "Information" },
    { href: "/dress-code", label: "Dress Code" },
    { href: "/registry", label: "Registry" },
    { href: "/rsvp", label: "RSVP" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background text-foreground selection:bg-primary/20">
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between md:justify-center relative">
          {/* Mobile Logo Left */}
          <div className="md:hidden font-script text-2xl text-primary">
            G & S
          </div>

          {/* Desktop Nav Center */}
          <nav className="hidden md:flex items-center gap-12">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a
                  className={cn(
                    "text-sm uppercase tracking-widest hover:text-primary transition-colors",
                    location === item.href
                      ? "text-primary font-bold border-b-2 border-primary pb-1"
                      : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </a>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button (simplified for mockup) */}
          <div className="md:hidden">
            <nav className="flex gap-4">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <a
                    className={cn(
                      "text-xs uppercase tracking-wider",
                      location === item.href ? "text-primary font-bold" : "text-muted-foreground"
                    )}
                  >
                    {item.label}
                  </a>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col animate-in fade-in duration-500">
        {children}
      </main>

      <footer className="py-12 bg-muted/30 border-t border-border/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-script text-4xl text-primary mb-6">Guy & Sydney</h2>
          <p className="font-serif text-muted-foreground italic mb-4">
            We can't wait to celebrate with you.
          </p>
          <p className="text-xs text-muted-foreground uppercase tracking-widest">
            © 2026 The Future Gibbs Family
          </p>
        </div>
      </footer>
    </div>
  );
}
