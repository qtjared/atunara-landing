"use client";

import { cn } from "@/lib/utils";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  icon?: React.ReactNode;
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", icon, children, ...props }, ref) => {
    const baseStyles = "group relative inline-flex items-center justify-center font-medium transition-all duration-[var(--ease-out)] active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none";
    
    const variants = {
      primary: "bg-gold text-navy rounded-full px-6 py-3",
      secondary: "bg-white/10 text-cream backdrop-blur-md rounded-full px-6 py-3 hover:bg-white/15",
      outline: "border border-white/20 text-cream rounded-full px-6 py-3 hover:bg-white/5",
      ghost: "text-cream hover:bg-white/10 rounded-full px-6 py-3",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], className)}
        {...props}
      >
        <span>{children}</span>
        {icon && (
          <span className="ml-3 w-8 h-8 rounded-full bg-navy/10 flex items-center justify-center transition-transform duration-[var(--ease-out)] group-hover:translate-x-1 group-hover:-translate-y-[1px] group-hover:scale-105">
            {icon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
