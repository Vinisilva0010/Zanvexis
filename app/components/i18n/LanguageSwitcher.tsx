"use client";

import { useLanguage } from "./LanguageProvider";
import type { Lang } from "@/lib/i18n";

export default function LanguageSwitcher({
  className = "",
}: {
  className?: string;
}) {
  const { lang, setLang } = useLanguage();

  const button = (value: Lang, label: string) => (
    <button
      type="button"
      onClick={() => setLang(value)}
      aria-pressed={lang === value}
      aria-label={value === "pt" ? "Português" : "English"}
      className={`px-2.5 py-1.5 font-mono text-xs font-black uppercase tracking-wider transition-colors ${
        lang === value
          ? "bg-shock text-base"
          : "bg-transparent text-white hover:text-shock"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div
      data-no-translate
      role="group"
      aria-label="Language / Idioma"
      className={`flex items-center border-[3px] border-white shadow-[3px_3px_0px_#000000] ${className}`}
    >
      {button("pt", "PT")}
      <span aria-hidden className="h-5 w-[3px] bg-white" />
      {button("en", "EN")}
    </div>
  );
}
