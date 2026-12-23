"use client";

import { useEffect, useRef } from "react";

type Theme = "theme1" | "theme2" | "theme3" | "theme4" | "theme5" | "theme6" | "theme7" | "theme8";

export default function ThemeSwitcher({
  theme,
  onChange,
  onContactClick,
}: {
  theme: Theme;
  onChange: (t: Theme) => void;
  onContactClick?: () => void;
}) {
  const switcherRef = useRef<HTMLDivElement>(null);

  // Keep the active sample visible when the bar overflows on small screens
  useEffect(() => {
    const active = switcherRef.current?.querySelector<HTMLElement>(".btn.active");
    const bar = active?.closest<HTMLElement>(".topbar");
    if (!active || !bar) return;
    const a = active.getBoundingClientRect();
    const b = bar.getBoundingClientRect();
    bar.scrollLeft += a.left + a.width / 2 - (b.left + b.width / 2);
  }, [theme]);

  return (
    <div className="switcher" ref={switcherRef}>
      <button className={`btn ${theme === "theme7" ? "active" : ""}`} onClick={() => onChange("theme7")}>
        Professional
      </button>
      <button className={`btn ${theme === "theme5" ? "active" : ""}`} onClick={() => onChange("theme5")}>
        Portfolio
      </button>
      <button className={`btn ${theme === "theme2" ? "active" : ""}`} onClick={() => onChange("theme2")}>
        Contractor
      </button>
      <button className={`btn ${theme === "theme3" ? "active" : ""}`} onClick={() => onChange("theme3")}>
        Small Business
      </button>
      <button className={`btn ${theme === "theme4" ? "active" : ""}`} onClick={() => onChange("theme4")}>
        Local Service
      </button>
      <button className={`btn ${theme === "theme8" ? "active" : ""}`} onClick={() => onChange("theme8")}>
        Restaurant
      </button>
      <button
        className="btn btn-contact ml-2"
        onClick={onContactClick}
      >
        Get a site like this
      </button>
    </div>
  );
}
