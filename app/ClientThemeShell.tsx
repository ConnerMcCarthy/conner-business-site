"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import ThemeSwitcher from "./ThemeSwitcher";
import Theme1Home from "./designs/simple-home";
import Theme2Home from "./designs/contractor-home";
import Theme3Home from "./designs/small-business-home";
import Theme4Home from "./designs/local-service-home";
import Theme5Home from "./designs/portfolio-home";
import Theme6Home from "./designs/custom-home";
import Theme7Home from "./designs/professional-home";
import Theme8Home from "./designs/restaurant-home";

type Theme = "theme1" | "theme2" | "theme3" | "theme4" | "theme5" | "theme6" | "theme7" | "theme8";

const THEME_PAGES: Record<Theme, React.ReactNode> = {
  theme1: <Theme1Home />,
  theme2: <Theme2Home />,
  theme3: <Theme3Home />,
  theme4: <Theme4Home />,
  theme5: <Theme5Home />,
  theme6: <Theme6Home />,
  theme7: <Theme7Home />,
  theme8: <Theme8Home />,
};

const THEMES: Theme[] = ["theme1", "theme2", "theme3", "theme4", "theme5", "theme6", "theme7", "theme8"];

export default function ClientThemeShell() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [theme, setTheme] = useState<Theme>("theme1");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Apply theme from URL ?theme= only once on initial load (e.g. /?theme=theme2#ask-ai)
  useEffect(() => {
    if (!mounted) return;
    const t = searchParams.get("theme");
    const themeFromUrl = THEMES.includes(t as Theme) ? (t as Theme) : null;
    if (themeFromUrl) {
      setTheme(themeFromUrl);
      document.documentElement.setAttribute("data-theme", themeFromUrl);
    } else {
      document.documentElement.setAttribute("data-theme", "theme1");
    }
  }, [mounted, searchParams]);

  // Scroll to hash (e.g. #ask-ai) once after initial theme-from-URL is applied
  useEffect(() => {
    if (!mounted || typeof window === "undefined") return;
    const hash = window.location.hash;
    if (hash) {
      const id = hash.slice(1);
      const scroll = () => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      const t = setTimeout(scroll, 400);
      return () => clearTimeout(t);
    }
  }, [mounted, searchParams]);

  function applyTheme(t: Theme) {
    setTheme(t);
    document.documentElement.setAttribute("data-theme", t);
    const url = `${pathname || "/"}?theme=${t}`;
    router.replace(url);
  }

  function goToContact() {
    router.replace(`${pathname || "/"}?theme=theme1#contact`);
  }

  return (
    <>
      {/* Sample switcher bar only shows while viewing a sample, not on the main homepage */}
      {mounted && theme !== "theme1" && (
        <header className="topbar">
          <Link href="/samples" className="brand text-base hover:underline">
            ← <span className="hidden sm:inline">All </span>Samples
          </Link>
          <ThemeSwitcher theme={theme} onChange={applyTheme} onContactClick={goToContact} />
        </header>
      )}

      {mounted ? THEME_PAGES[theme] : THEME_PAGES.theme1}
    </>
  );
}
