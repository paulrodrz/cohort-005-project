/** The localStorage key the inline script in `root.tsx` reads before paint. */
export const THEME_STORAGE_KEY = "cadence-theme";

type ThemeTarget = {
  root: { classList: { toggle(token: string, force: boolean): unknown } };
  storage: { setItem(key: string, value: string): void };
};

/**
 * Put the page in dark or light mode and remember the choice. A storage that
 * refuses the write (private mode, quota) still leaves the page switched.
 */
export function applyTheme(isDark: boolean, { root, storage }: ThemeTarget) {
  root.classList.toggle("dark", isDark);
  try {
    storage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  } catch {}
}
