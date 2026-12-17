import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/motion";

// The hero name as kinetic type:
//  1. load: letters rise out of their line one by one
//  2. cursor: letters near the pointer lift and lean toward it (spring-smoothed); the letter
//     under the pointer takes the signal colour
//  3. idle: every few seconds a soft wave travels through the name, left to right
// Transforms are written straight to the DOM from one rAF loop, so React never re-renders.
// The loop stops while the name is offscreen.

const RADIUS = 220; // px of influence around the pointer
const LIFT = 22; // max lift in px
const WAVE_EVERY = 5200; // ms between idle waves
const WAVE_SPEED = 0.9; // letters per 60ms-ish

function Line({ text, offset, refs, accentTail }) {
    return (
        <span className="kn-line block pb-[0.08em] -mb-[0.08em]">
            {text.split("").map((ch, i) => {
                const idx = offset + i;
                return (
                    <span key={i} className="kn-slot inline-block" style={{ "--i": idx }}>
                        <span
                            ref={(el) => {
                                refs.current[idx] = el;
                            }}
                            className="kn-letter inline-block will-change-transform"
                        >
                            {ch}
                        </span>
                    </span>
                );
            })}
            {accentTail && (
                <span className="kn-slot inline-block" style={{ "--i": offset + text.length }}>
                    <span
                        ref={(el) => {
                            refs.current[offset + text.length] = el;
                        }}
                        className="kn-letter inline-block text-signal"
                    >
                        {accentTail}
                    </span>
                </span>
            )}
        </span>
    );
}

export function KineticName({ first, last, id, className }) {
    const refs = useRef([]);
    const h1Ref = useRef(null);
    const reduced = useReducedMotion();
    const total = first.length + last.length + 1;

    useEffect(() => {
        if (reduced) return;
        const letters = refs.current.slice(0, total).filter(Boolean);
        const n = letters.length;
        const state = letters.map(() => ({ y: 0, r: 0, vy: 0, vr: 0, hot: false }));
        const pointer = { x: -1e4, y: -1e4, active: false, last: 0 };
        let centers = []; // page coordinates, so scrolling needs no re-measure
        let raf = 0;
        let started = false;
        let onScreen = true;
        let waveStart = performance.now() + 2200; // first wave after the load animation
        const fine = window.matchMedia("(pointer: fine)").matches;

        const measure = () => {
            centers = letters.map((el) => {
                const r = el.parentElement.getBoundingClientRect();
                return { x: r.left + window.scrollX + r.width / 2, y: r.top + window.scrollY + r.height / 2 };
            });
        };
        measure();

        const onMove = (e) => {
            pointer.x = e.pageX;
            pointer.y = e.pageY;
            pointer.active = true;
            pointer.last = performance.now();
        };
        const onLeave = () => (pointer.active = false);

        if (fine) {
            window.addEventListener("pointermove", onMove, { passive: true });
            document.addEventListener("pointerleave", onLeave);
        }
        window.addEventListener("resize", measure);
        const ro = new ResizeObserver(measure);
        letters.forEach((el) => ro.observe(el.parentElement));

        const tick = (now) => {
            if (!onScreen) {
                raf = 0;
                return;
            }
            raf = requestAnimationFrame(tick);

            // Idle wave: runs when the pointer hasn't moved near the name for a while.
            const idle = !pointer.active || now - pointer.last > 2500;
            if (idle && now - waveStart > WAVE_EVERY) waveStart = now;
            const wavePos = ((now - waveStart) / 60) * WAVE_SPEED; // which letter the crest is on

            for (let i = 0; i < n; i++) {
                const c = centers[i];
                if (!c) continue;
                let ty = 0;
                let tr = 0;
                let hot = false;

                if (pointer.active) {
                    const dx = pointer.x - c.x;
                    const dy = pointer.y - c.y;
                    const d = Math.hypot(dx, dy);
                    if (d < RADIUS) {
                        const f = 1 - d / RADIUS;
                        const ease = f * f * (3 - 2 * f);
                        ty = -LIFT * ease;
                        tr = Math.max(-1, Math.min(1, dx / RADIUS)) * 8 * ease;
                        hot = d < 46;
                    }
                }
                if (idle) {
                    const k = wavePos - i;
                    if (k > -1.5 && k < 4) {
                        const w = Math.exp(-((k - 1) * (k - 1)) / 1.6);
                        ty += -12 * w;
                        tr += -3 * w;
                    }
                }

                // Spring toward the target (small overshoot, quick settle).
                const s = state[i];
                s.vy += (ty - s.y) * 0.16;
                s.vy *= 0.72;
                s.y += s.vy;
                s.vr += (tr - s.r) * 0.16;
                s.vr *= 0.72;
                s.r += s.vr;

                letters[i].style.transform = `translate3d(0, ${s.y.toFixed(2)}px, 0) rotate(${s.r.toFixed(2)}deg)`;
                if (hot !== s.hot) {
                    s.hot = hot;
                    letters[i].classList.toggle("kn-hot", hot);
                }
            }
        };

        // Start after the load rise has finished so the two don't fight; then stop clipping
        // the lines so lifted letters can rise above them.
        const start = () => {
            if (started && onScreen && !raf) raf = requestAnimationFrame(tick);
        };
        const io = new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;
            start();
        });
        io.observe(h1Ref.current);

        const startId = setTimeout(() => {
            h1Ref.current?.classList.add("kn-ready");
            measure();
            started = true;
            start();
        }, 60 + total * 38 + 1000);

        return () => {
            clearTimeout(startId);
            cancelAnimationFrame(raf);
            ro.disconnect();
            io.disconnect();
            window.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerleave", onLeave);
            window.removeEventListener("resize", measure);
            letters.forEach((el) => {
                el.style.transform = "";
                el.classList.remove("kn-hot");
            });
        };
    }, [reduced, total]);

    return (
        <h1 ref={h1Ref} id={id} className={className} aria-label={`${first} ${last}`}>
            <span aria-hidden="true">
                <Line text={first} offset={0} refs={refs} />
                <Line text={last} offset={first.length} refs={refs} accentTail="." />
            </span>
        </h1>
    );
}
