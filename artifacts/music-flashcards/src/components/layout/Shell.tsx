import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  Home,
  BarChart2,
  FlaskConical,
  LogIn,
  LogOut,
  User,
  Library,
  Layers,
} from "lucide-react";
import { useAppAuth } from "@/contexts/AuthContext";

export function Shell({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const {
    user,
    isLoading: authLoading,
    isAuthenticated,
    login,
    logout,
  } = useAppAuth();

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/resources", label: "Resources", icon: Library },
    { href: "/flashcards", label: "Flashcards", icon: Layers },
    { href: "/test", label: "Test Mode", icon: FlaskConical },
    { href: "/progress", label: "Progress", icon: BarChart2 },
  ];

  const isFlashcardsActive =
    location.startsWith("/flashcards") ||
    location.startsWith("/study-session") ||
    location.startsWith("/decks") ||
    location.startsWith("/study");

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row overflow-hidden">
      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border pb-safe overflow-x-auto">
        <ul className="flex items-center justify-around p-2 min-w-min">
          {navItems.map((item) => {
            const isActive =
              (item.href === "/flashcards" ? isFlashcardsActive : false) ||
              location === item.href ||
              (item.href !== "/" && location.startsWith(item.href));
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex flex-col items-center p-2 rounded-xl transition-all duration-150",
                    isActive ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  <item.icon className="w-5 h-5 mb-1" />
                  <span className="text-[9px] font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-56 h-screen border-r border-border bg-white shrink-0 sticky top-0">
        <div className="px-5 py-6 border-b border-border">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
              <BookOpen className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-semibold text-foreground">
              Edexcel Music
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-1.5">
            A-Level Revision
          </p>
        </div>

        <div className="px-3 py-4 flex-1 overflow-y-auto">
          <p className="px-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mb-2">
            Navigation
          </p>
          <ul className="space-y-0.5">
            {navItems.map((item) => {
              const isActive =
                (item.href === "/flashcards" ? isFlashcardsActive : false) ||
                location === item.href ||
                (item.href !== "/" && location.startsWith(item.href));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150",
                      isActive
                        ? "bg-primary/8 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                  >
                    <item.icon className="w-4 h-4 shrink-0" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="px-5 py-4 border-t border-border space-y-2">
          <p className="text-[10px] text-muted-foreground">Exam: 8 June 2026</p>
          {!authLoading &&
            (isAuthenticated ? (
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <User className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-xs text-foreground font-medium truncate max-w-[120px]">
                    {user?.email?.split("@")[0] ?? "You"}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-foreground transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign out
                </button>
              </div>
            ) : (
              <button
                onClick={login}
                className="flex items-center gap-1.5 text-[11px] text-primary hover:text-primary/80 font-medium transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" />
                Sign in to save progress
              </button>
            ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24 md:pb-0">
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-10">
          {children}
        </div>
      </main>
    </div>
  );
}
