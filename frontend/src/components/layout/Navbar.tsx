import { Link, useLocation } from "wouter";
import { Film, Home, Library, Star, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Discover", icon: Home },
    { href: "/browse", label: "Browse All", icon: Library },
    { href: "/recommendations", label: "For You", icon: Sparkles },
    { href: "/ratings", label: "My Ratings", icon: Star },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group transition-opacity hover:opacity-80">
          <Film className="w-6 h-6 text-primary" />
          <span className="font-serif font-semibold text-xl tracking-wide">Cinephile</span>
        </Link>
        
        <div className="flex items-center gap-1 sm:gap-6">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.href;
            
            return (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-md transition-all text-sm font-medium",
                  isActive 
                    ? "text-primary bg-primary/10" 
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline-block">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
