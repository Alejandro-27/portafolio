"use client"

import { useLanguage } from "@/components/language-provider"
import { cn } from "@/lib/utils"
import type { Language } from "@/lib/i18n"

const languages: { value: Language; label: string }[] = [
  { value: "es", label: "ES" },
  { value: "en", label: "EN" },
]

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.a11y.language}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-xl border border-border bg-muted/50 p-1",
        className,
      )}
    >
      {languages.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          onClick={() => setLang(value)}
          aria-pressed={lang === value}
          lang={value}
          className={cn(
            "min-h-9 min-w-11 rounded-lg px-2 text-xs font-semibold transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            lang === value
              ? "bg-background text-primary shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
