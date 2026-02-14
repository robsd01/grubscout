"use client";

interface ToggleProps {
  on: boolean;
  onToggle: () => void;
  size?: "sm" | "md";
}

export function Toggle({ on, onToggle, size = "md" }: ToggleProps) {
  const width = size === "sm" ? "w-[38px]" : "w-[46px]";
  const height = size === "sm" ? "h-[22px]" : "h-[26px]";
  const dot = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  const translate = size === "sm" ? "translate-x-[16px]" : "translate-x-[20px]";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onToggle}
      className={`${width} ${height} relative shrink-0 cursor-pointer rounded-full transition-colors ${
        on ? "bg-fire" : "bg-charcoal/15"
      }`}
    >
      <span
        className={`${dot} absolute top-[3px] left-[3px] rounded-full bg-white shadow-sm transition-transform ${
          on ? translate : "translate-x-0"
        }`}
      />
    </button>
  );
}
