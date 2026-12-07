import { useEffect, useState } from "react";
import { applyTheme } from "~/lib/theme";

/** Whether the page is in dark mode, and a toggle that flips and saves it. */
export function useThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggleDarkMode() {
    const next = !isDark;
    setIsDark(next);
    applyTheme(next, {
      root: document.documentElement,
      storage: localStorage,
    });
  }

  return { isDark, toggleDarkMode };
}
