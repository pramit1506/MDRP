"use client";

import React from "react";
import { Languages } from "lucide-react";
import { useLanguage } from "@/providers/language-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LanguageToggleProps {
  className?: string;
  variant?: "ghost" | "outline" | "default";
  showLabel?: boolean;
}

export function LanguageToggle({
  className,
  variant = "ghost",
  showLabel = true,
}: LanguageToggleProps) {
  const { language, toggleLanguage, t } = useLanguage();
  const isHindi = language === "hi";

  return (
    <Button
      variant={variant}
      size="sm"
      onClick={toggleLanguage}
      className={cn(
        "relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 border border-border/60 hover:border-blue-500/50 hover:bg-accent/40",
        isHindi ? "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/30" : "text-muted-foreground",
        className
      )}
      title={isHindi ? "Switch to English" : "हिन्दी में बदलें"}
      aria-label={t("nav.toggleLanguage")}
      aria-pressed={isHindi}
      role="switch"
      aria-checked={isHindi}
    >
      <Languages className="h-4 w-4 shrink-0 transition-transform duration-300" />
      {showLabel && (
        <span className="font-semibold tracking-wide">
          {isHindi ? "हिन्दी" : "EN"}
        </span>
      )}
      <span className="sr-only">
        {isHindi ? "Current language is Hindi. Click to switch to English." : "Current language is English. Click to switch to Hindi."}
      </span>
    </Button>
  );
}
