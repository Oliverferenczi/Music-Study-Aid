import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { BookOpen, Headphones, Home, Settings, Trophy } from "lucide-react";

export function Shell({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/set-works", label: "Set Works", icon: BookOpen },
    { href: "/wider-listening", label: "Wider Listening", icon: Headphones },
    { href: "/progress", label: "Progress", icon: Trophy },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row overflow-hidden">
      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-t border-white/5 pb-safe">
        <ul className="flex items-center justify-around p-2">
          {navItems.map((item) => {
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <li key={item.href}>
                <Link 
                  href={item.href}
                  className={cn(
                    "flex flex-col items-center p-2 rounded-xl transition-all duration-200",
                    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <item.icon className={cn("w-5 h-5 mb-1", isActive && "fill-primary/20")} />
                  <span className="text-[10px] font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 h-screen border-r border-white/5 bg-card/30 backdrop-blur-xl shrink-0 sticky top-0">
        <div className="p-6">
          <div className="flex items-center gap-3 text-xl font-display font-bold text-foreground">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            Edexcel Music
          </div>
        </div>
        
        <div className="px-4 py-2 flex-1">
          <p className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Menu</p>
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
              return (
                <li key={item.href}>
                  <Link 
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                      isActive 
                        ? "bg-primary/10 text-primary" 
                        : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                    )}
                  >
                    <item.icon className={cn(
                      "w-4 h-4 transition-transform duration-200 group-hover:scale-110", 
                      isActive && "fill-primary/20"
                    )} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24 md:pb-0 scroll-smooth">
        <div className="max-w-6xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
