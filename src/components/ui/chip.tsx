"use client";

interface ChipProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  icon?: string;
}

export function Chip({ label, active = false, onClick, icon }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
        active
          ? "bg-fire text-white"
          : "bg-charcoal/5 text-charcoal/70 hover:bg-charcoal/10"
      }`}
    >
      {icon && <span>{icon}</span>}
      {label}
    </button>
  );
}
