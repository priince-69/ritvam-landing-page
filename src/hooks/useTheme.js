
import { useEffect, useState } from "react";

const KEY = "ritvam-theme";

export default function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "dark" || saved === "light") {
        return saved;
      }
    } catch (e) {}

    // Default theme
    return "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    try {
      localStorage.setItem(KEY, theme);
    } catch (e) {}
  }, [theme]);

  const toggle = () =>
    setTheme((current) =>
      current === "dark" ? "light" : "dark"
    );

  return [theme, toggle];
}
