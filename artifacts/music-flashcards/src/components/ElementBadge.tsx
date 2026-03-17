import { cn } from "@/lib/utils";

interface ElementBadgeProps {
  letter: string;
  name: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function ElementBadge({ letter, name, className, size = "md" }: ElementBadgeProps) {
  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-1.5",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full font-medium border border-border bg-muted text-muted-foreground",
        sizeClasses[size],
        className
      )}
    >
      <span className="font-bold opacity-80">{letter}</span>
      <span>{name}</span>
    </div>
  );
}
