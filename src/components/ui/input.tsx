import { type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: string;
}

export function Input({ icon, className = "", ...props }: InputProps) {
  return (
    <div className="relative">
      {icon && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm">
          {icon}
        </span>
      )}
      <input
        className={`w-full rounded-xl border border-charcoal/10 bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-fire focus:outline-none ${
          icon ? "pl-9" : ""
        } ${className}`}
        {...props}
      />
    </div>
  );
}
