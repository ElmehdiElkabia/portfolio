import { useEffect, useRef } from "react";
import { useInView, usePageVisible, useReducedMotion } from "@/hooks/motion";
import { useTheme } from "@/theme/theme-context";

// Flow-field timeline. Time flows left → right as a uniform stream; each milestone is a
// cylinder in that stream, so lines bend around it. The field is computed (potential flow:
// w = U(z + R²/z), superposed per obstacle), never drawn by hand. Two layers of ink: fine
// streamlines (static, cached) and short tapered strokes running at local speed.

function makeField(obstacles) {
    const U = 1;
    return (x, y) => {
        let u = U;
        let v = 0.1 * Math.sin(x * 0.006 + y * 0.011);
        for (const o of obstacles) {
            const dx = x - o.x;
            const dy = y - o.y;
            const r2 = dx * dx + dy * dy;
            const R2 = o.r * o.r;
            if (r2 < R2 * 0.9) return [0, 0, true];
            const r4 = r2 * r2;
            u -= (U * R2 * (dx * dx - dy * dy)) / r4;
            v -= (U * R2 * 2 * dx * dy) / r4;
        }
        return [u, v, false];
    };
}

function traceLines(W, H, field, spacing) {
    const lines = [];
    const step = 3;
    const N = Math.round((spacing * 4.5) / step);
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let gy = spacing / 2; gy < H; gy += spacing) {
        for (let gx = -spacing; gx < W + spacing; gx += spacing) {
            const sx = gx + (rnd() - 0.5) * spacing * 0.8;
            const sy = gy + (rnd() - 0.5) * spacing * 0.8;
            const half = (dir) => {
                const pts = [];
                let x = sx,
                    y = sy;
                for (let i = 0; i < N; i++) {
                    const [u1, v1, in1] = field(x, y);
                    if (in1) break;
                    const m1 = Math.hypot(u1, v1) || 1e-6;
                    const mx = x + ((dir * u1) / m1) * step * 0.5;
                    const my = y + ((dir * v1) / m1) * step * 0.5;
                    const [u2, v2, in2] = field(mx, my);
                    if (in2) break;
                    const m2 = Math.hypot(u2, v2) || 1e-6;
                    x += ((dir * u2) / m2) * step;
                    y += ((dir * v2) / m2) * step;
                    pts.push([x, y, m2]);
                }
                return pts;
            };
            const back = half(-1).reverse();
            const [u0, v0, in0] = field(sx, sy);
            if (in0) continue;
            const pts = [...back, [sx, sy, Math.hypot(u0, v0)], ...half(1)];
            if (pts.length < 6) continue;
            // time of flight along the line (∫ ds / f(|v|), f compressive)
            const t = [0];
            for (let i = 1; i < pts.length; i++) t.push(t[i - 1] + step / Math.pow(Math.max(pts[i][2], 0.05), 0.6));
            lines.push({ pts, t, T: t[t.length - 1], off: rnd() * 400 });
        }
    }
    return lines;
}

const cssColor = (name, alpha = 1) => {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return `hsl(${v.split("/")[0]} / ${alpha})`;
};

export function FlowField({ milestones, className }) {
    const canvasRef = useRef(null);
    const reduced = useReducedMotion();
    const visible = usePageVisible();
    const [wrapRef, inView] = useInView({ once: false, rootMargin: "100px" });
    const { theme } = useTheme();
    const run = inView && visible && !reduced;
    const runRef = useRef(run);
    const startRef = useRef(null);

    // The loop stops itself when it shouldn't run; this restarts it.
    useEffect(() => {
        runRef.current = run;
        if (run) startRef.current?.();
    }, [run]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        let lines = [];
        let base = null;
        let W = 0,
            H = 0,
            dpr = 1;
        let ramp = [];
        let obstacles = [];

        const build = () => {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            const rect = canvas.getBoundingClientRect();
            W = rect.width;
            H = rect.height;
            canvas.width = Math.round(W * dpr);
            canvas.height = Math.round(H * dpr);
            const R = Math.max(18, Math.min(W * 0.045, H * 0.16));
            obstacles = milestones.map((m, i) => ({ x: m.at * W, y: H * (i % 2 ? 0.56 : 0.44), r: R }));
            const field = makeField(obstacles);
            const spacing = W < 640 ? 18 : 22;
            lines = traceLines(W, H, field, spacing);

            const dark = document.documentElement.classList.contains("dark");
            const inkA = dark ? 0.13 : 0.2;
            ramp = dark
                ? ["#4b5a6b", "#6b7a8c", "#9a7d55", "#c97c3c", "#ff6a1a"]
                : ["#2c3a4a", "#3e525c", "#705c3a", "#9e6828", "#d4561a"];

            // Cache the fine engraved base layer.
            base = document.createElement("canvas");
            base.width = canvas.width;
            base.height = canvas.height;
            const b = base.getContext("2d");
            b.scale(dpr, dpr);
            b.strokeStyle = cssColor("--foreground", inkA);
            b.lineWidth = 0.7;
            b.lineCap = "round";
            for (const L of lines) {
                b.beginPath();
                L.pts.forEach(([x, y], i) => (i ? b.lineTo(x, y) : b.moveTo(x, y)));
                b.stroke();
            }
            // Milestone rings: double outline like a charted island.
            for (const o of obstacles) {
                b.strokeStyle = cssColor("--foreground", 0.55);
                b.lineWidth = 1;
                b.beginPath();
                b.arc(o.x, o.y, o.r * 0.62, 0, Math.PI * 2);
                b.stroke();
                b.strokeStyle = cssColor("--foreground", 0.22);
                b.beginPath();
                b.arc(o.x, o.y, o.r * 0.78, 0, Math.PI * 2);
                b.stroke();
            }
        };

        const colorFor = (m) => ramp[Math.min(ramp.length - 1, Math.max(0, Math.floor((m - 0.55) * 4.2)))];

        const draw = (clock) => {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(base, 0, 0);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.lineCap = "round";
            const tail = 9;
            for (const L of lines) {
                const head = (clock * 22 + L.off) % (L.T + 40);
                if (head > L.T) continue;
                // find index range [head - tail, head]
                let i1 = 0;
                while (i1 < L.t.length - 1 && L.t[i1] < head) i1++;
                let i0 = i1;
                while (i0 > 0 && L.t[i0] > head - tail) i0--;
                if (i1 - i0 < 1) continue;
                const m = L.pts[i1][2];
                const edge = Math.min(1, Math.min(head, L.T - head) / 12); // taper at both ends
                ctx.strokeStyle = colorFor(m);
                ctx.globalAlpha = 0.85 * edge;
                ctx.lineWidth = 1.4;
                ctx.beginPath();
                for (let i = i0; i <= i1; i++) {
                    const [x, y] = L.pts[i];
                    i === i0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
                }
                ctx.stroke();
            }
            ctx.globalAlpha = 1;
        };

        build();
        let raf = 0;
        let clock = 6;
        let last = performance.now();
        const loop = (now) => {
            if (!runRef.current) {
                raf = 0;
                return;
            }
            raf = requestAnimationFrame(loop);
            clock += Math.min(0.05, (now - last) / 1000);
            last = now;
            draw(clock);
        };
        draw(clock);
        startRef.current = () => {
            if (raf) return;
            last = performance.now();
            raf = requestAnimationFrame(loop);
        };
        startRef.current();

        const ro = new ResizeObserver(() => {
            build();
            draw(clock);
        });
        ro.observe(canvas);
        return () => {
            startRef.current = null;
            cancelAnimationFrame(raf);
            ro.disconnect();
        };
    }, [milestones, theme]);

    return (
        <div ref={wrapRef} className={className}>
            <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />
        </div>
    );
}
