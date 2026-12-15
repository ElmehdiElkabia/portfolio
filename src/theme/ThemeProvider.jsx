import { useCallback, useEffect, useState } from "react";
import { ThemeContext } from "./theme-context";

// Same cookie as the previous site, so returning visitors keep their choice.
const COOKIE = "theme-preference";

const readCookie = () => {
    const m = document.cookie.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]*)`));
    return m ? m[1] : null;
};

const writeCookie = (value) => {
    const expires = new Date(Date.now() + 365 * 864e5).toUTCString();
    document.cookie = `${COOKIE}=${value};expires=${expires};path=/;SameSite=Lax`;
};

export function ThemeProvider({ children }) {
    // index.html already applied the class before paint; read it back.
    const [theme, setTheme] = useState(() =>
        typeof document !== "undefined" && !document.documentElement.classList.contains("dark") ? "light" : "dark"
    );

    useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle("dark", theme === "dark");
        document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0a0c11" : "#f2f0ea");
        if (readCookie() !== theme) writeCookie(theme);
    }, [theme]);

    const toggle = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);

    return <ThemeContext.Provider value={{ theme, setTheme, toggle }}>{children}</ThemeContext.Provider>;
}
