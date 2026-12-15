import { useEffect, useState } from "react";
import { useInView, useReducedMotion } from "@/hooks/motion";

const GLYPHS = "0123456789#%&*+=<>/";

// "Number from glyph noise": digits scramble, then lock one by one, left to right.
export function Scramble({ value, className, step = 70 }) {
    const text = String(value);
    const [ref, inView] = useInView();
    const reduced = useReducedMotion();
    const [shown, setShown] = useState(text);
    const [locked, setLocked] = useState(reduced ? text.length : 0);

    useEffect(() => {
        if (!inView || reduced) return;
        let frame = 0;
        let raf;
        const start = performance.now();
        const tick = (now) => {
            const n = Math.min(text.length, Math.floor((now - start - 250) / (step * 2)) + 1);
            frame++;
            setLocked(Math.max(0, n));
            setShown(
                text
                    .split("")
                    .map((ch, i) => (i < n ? ch : GLYPHS[(frame * 7 + i * 13) % GLYPHS.length]))
                    .join("")
            );
            if (n < text.length) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [inView, reduced, text, step]);

    return (
        <span ref={ref} className={className}>
            <span aria-hidden="true" className="tabular">
                {shown.split("").map((ch, i) => (
                    <span key={i} className={i < locked ? "" : "opacity-50"}>
                        {ch}
                    </span>
                ))}
            </span>
            <span className="sr-only">{text}</span>
        </span>
    );
}
