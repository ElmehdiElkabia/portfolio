import { useEffect, useState } from "react";
import { Moon, Sun, Menu, X, TerminalSquare, Download } from "lucide-react";
import { useTheme } from "@/theme/theme-context";
import { useCvAvailable } from "@/hooks/useCvAvailable";
import { CV_PATH, profile } from "@/data/profile";
import { openTerminal } from "@/components/terminal/terminal-events";
import { cn } from "@/lib/utils";

const LINKS = [
    { href: "#work", label: "Work" },
    { href: "#stack", label: "Stack" },
    { href: "#journey", label: "Journey" },
    { href: "#contact", label: "Contact" },
];

export function Monogram({ className }) {
    return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
            <path d="M14 18h16M14 32h12M14 46h16M14 18v28M36 18h16M36 32h12M36 46h16M36 18v28" stroke="currentColor" strokeWidth="4" fill="none" />
            <rect x="46" y="42" width="8" height="8" className="fill-signal" />
        </svg>
    );
}

export default function Navbar() {
    const { theme, toggle } = useTheme();
    const cv = useCvAvailable();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    const iconBtn =
        "inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors";

    return (
        <>
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] btn-signal"
            >
                Skip to content
            </a>
            <header
                className={cn(
                    "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300",
                    scrolled || open ? "bg-background/80 backdrop-blur-md border-b border-border" : "border-b border-transparent"
                )}
            >
                <nav aria-label="Primary" className="container flex h-16 items-center justify-between">
                    <a href="#top" className="flex items-center gap-3 text-foreground" aria-label={`${profile.name} — home`}>
                        <Monogram className="h-8 w-8" />
                        <span className="hidden sm:block font-display font-semibold tracking-tight">{profile.name}</span>
                    </a>

                    <ul className="hidden md:flex items-center gap-1">
                        {LINKS.map((l, i) => (
                            <li key={l.href}>
                                <a
                                    href={l.href}
                                    className="group flex items-baseline gap-1.5 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    <span className="font-mono text-[10px] text-signal-ink/80">0{i + 1}</span>
                                    <span className="link-underline">{l.label}</span>
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-1">
                        <button type="button" onClick={openTerminal} className={iconBtn} aria-label="Open terminal" title="Terminal (press ~)">
                            <TerminalSquare className="h-4 w-4" />
                        </button>
                        <button
                            type="button"
                            onClick={toggle}
                            className={iconBtn}
                            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
                        >
                            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                        </button>
                        {cv && (
                            <a href={CV_PATH} download className="hidden md:inline-flex btn-ghost h-9 ml-2 px-3">
                                <Download /> CV
                            </a>
                        )}
                        <button
                            type="button"
                            className={cn(iconBtn, "md:hidden")}
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                            aria-label={open ? "Close menu" : "Open menu"}
                            onClick={() => setOpen((o) => !o)}
                        >
                            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                        </button>
                    </div>
                </nav>

                {open && (
                    <div id="mobile-menu" className="md:hidden border-t border-border bg-background">
                        <ul className="container py-4 space-y-1">
                            {LINKS.map((l, i) => (
                                <li key={l.href}>
                                    <a
                                        href={l.href}
                                        onClick={() => setOpen(false)}
                                        className="flex items-baseline gap-3 py-3 text-2xl font-display font-semibold tracking-tight"
                                    >
                                        <span className="font-mono text-xs text-signal-ink">0{i + 1}</span>
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                            {cv && (
                                <li className="pt-3">
                                    <a href={CV_PATH} download className="btn-signal w-full">
                                        <Download /> Download CV
                                    </a>
                                </li>
                            )}
                        </ul>
                    </div>
                )}
            </header>
        </>
    );
}
