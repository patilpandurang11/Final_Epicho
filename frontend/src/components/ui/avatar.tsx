"use client";
import React from "react";
import { cn } from "@/lib/utils";

export interface AvatarProps {
  src?: string | null;
  fallback?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  fallback = "?",
  size = "md",
  className,
}) => {
  const sizes = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-14 h-14 text-base",
    xl: "w-20 h-20 text-xl",
  };

  if (src)
    return (
      <img
        src={src}
        alt={fallback}
        className={cn("rounded-full object-cover", sizes[size], className)}
      />
    );

  return (
    <div
      className={cn(
        "rounded-full bg-gradient-to-br from-[#9A3412] to-[#C2410C] text-white font-bold flex items-center justify-center",
        sizes[size],
        className
      )}
    >
      {fallback.charAt(0).toUpperCase()}
    </div>
  );
};
