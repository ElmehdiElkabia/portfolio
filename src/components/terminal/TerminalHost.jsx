import { lazy, Suspense, useEffect, useState } from "react";
import { useTheme } from "@/theme/theme-context";
import { useCvAvailable } from "@/hooks/useCvAvailable";
import { onOpenTerminal } from "./terminal-events";

const Terminal = lazy(() => import("./Terminal"));

// Loads the terminal on first use: a button, or the ~ / ` key outside text fields.
export default function TerminalHost() {
    const [open, setOpen] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const { setTheme } = useTheme();
    const cvOk = useCvAvailable();

    useEffect(() => {
        const show = () => {
            setLoaded(true);
            setOpen(true);
        };
        const off = onOpenTerminal(show);
        const onKey = (e) => {
            const t = e.target;
            const typing = t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
            if (!typing && (e.key === "~" || e.key === "`") && !document.querySelector("dialog[open]")) {
                e.preventDefault();
                show();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => {
            off();
            window.removeEventListener("keydown", onKey);
        };
    }, []);

    if (!loaded) return null;
    return (
        <Suspense fallback={null}>
            <Terminal open={open} onClose={() => setOpen(false)} setTheme={setTheme} cvOk={cvOk} />
        </Suspense>
    );
}
