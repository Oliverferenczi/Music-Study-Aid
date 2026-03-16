import { ELEMENT_COLORS } from "@/data/flashcardData";
import { cn } from "@/lib/utils";

interface ElementBadgeProps {
  letter: string;
  name: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function ElementBadge({ letter, name, className, size = "md" }: ElementBadgeProps) {
  const colors = ELEMENT_COLORS[letter] ?? {
    bg: "rgba(100,116,139,0.15)",
    text: "#94a3b8",
    border: "rgba(100,116,139,0.35)",
    label: name,
  };

  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-1.5",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full font-medium border",
        sizeClasses[size],
        className
      )}
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
        borderColor: colors.border,
      }}
    >
      <span className="font-bold opacity-80">{letter}</span>
      <span>{name}</span>
    </div>
  );
}
