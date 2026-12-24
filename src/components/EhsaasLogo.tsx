"use client";

import React from "react";

interface EhsaasLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: "h-7 w-7 rounded-lg",
  md: "h-11 w-11 rounded-2xl",
  lg: "h-14 w-14 rounded-2xl",
};

export function EhsaasLogo({ size = "md", className = "" }: EhsaasLogoProps) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-amber-400/50 bg-[#0b4f3a] shadow-sm ${SIZE_MAP[size]} ${className}`}
    >
      <img
        src="/images/ehsaas-logo.png"
        alt="Ehsaas Pakistan Unified Relief Logo"
        className="h-full w-full object-cover"
      />
    </span>
  );
}
