"use client";

import type { CSSProperties } from "react";
import { useEffect, useMemo, useState } from "react";
import { Clock, Languages, Palette } from "lucide-react";

const languageOptions = [
  { value: "en", label: "English" },
  { value: "hi", label: "हिंदी" },
] as const;

const themeOptions = [
  { value: "gold", label: "Golden", color: "#d6ad55" },
  { value: "blue", label: "Deep Blue", color: "#2f7fe8" },
  { value: "red", label: "Deep Red", color: "#c83a3a" },
  { value: "orange", label: "Orange", color: "#e97722" },
  { value: "green", label: "Green", color: "#18a957" },
] as const;

type Language = (typeof languageOptions)[number]["value"];
type Theme = (typeof themeOptions)[number]["value"];

function applyPreference(lang: Language, theme: Theme) {
  document.documentElement.dataset.lang = lang;
  document.documentElement.dataset.theme = theme;
  document.documentElement.lang = lang === "hi" ? "hi" : "en";
}

export function SitePreferences() {
  const [lang, setLang] = useState<Language>("en");
  const [theme, setTheme] = useState<Theme>("gold");
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const savedLang = localStorage.getItem("mgh-lang") as Language | null;
    const savedTheme = localStorage.getItem("mgh-theme") as Theme | null;
    const nextLang = savedLang === "hi" ? savedLang : "en";
    const nextTheme = themeOptions.some((option) => option.value === savedTheme)
      ? (savedTheme as Theme)
      : "gold";
    setLang(nextLang);
    setTheme(nextTheme);
    applyPreference(nextLang, nextTheme);
  }, []);

  useEffect(() => {
    applyPreference(lang, theme);
    localStorage.setItem("mgh-lang", lang);
    localStorage.setItem("mgh-theme", theme);
  }, [lang, theme]);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const dateTime = useMemo(() => {
    if (!now) return "Date & Time";

    return new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(now);
  }, [lang, now]);

  return (
    <div className="site-controls" aria-label="Website controls">
      <div className="live-time">
        <Clock size={15} />
        <span>{dateTime}</span>
      </div>
      <div className="control-group" aria-label="Language selector">
        <Languages size={15} />
        {languageOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            className={lang === option.value ? "active" : ""}
            onClick={() => setLang(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div className="theme-group" aria-label="Color theme selector">
        <Palette size={15} />
        {themeOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            className={theme === option.value ? "active" : ""}
            style={{ "--swatch": option.color } as CSSProperties}
            onClick={() => setTheme(option.value)}
            aria-label={option.label}
            title={option.label}
          />
        ))}
      </div>
    </div>
  );
}
