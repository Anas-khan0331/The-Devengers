import Script from "next/script";

const themeInit = `
(function() {
  try {
    var key = "theme";
    var defaultTheme = "system";
    var theme = localStorage.getItem(key) || defaultTheme;
    var systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var resolved = theme === "system" ? (systemDark ? "dark" : "light") : theme;
    if (resolved === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    document.documentElement.style.colorScheme = resolved;
  } catch (e) {}
})();
`;

export function ThemeScript() {
  return (
    <Script
      id="theme-init"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{ __html: themeInit }}
    />
  );
}
