type BadgeVariant = "default" | "success" | "warning" | "fire";

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-charcoal/5 text-charcoal/70",
  success: "bg-mint/15 text-mint",
  warning: "bg-gold/15 text-fire-dark",
  fire: "bg-fire/10 text-fire",
};

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

export function Badge({
  variant = "default",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
