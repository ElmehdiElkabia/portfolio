// Static fallback for the glass chip (no WebGL2, reduced motion, or small screens).
// The same three layers drawn as an isometric line figure.
export function ChipPoster() {
    const iso = (x, y, z) => [300 + (x - z) * 0.866 * 150, 300 + (x + z) * 0.5 * 150 - y * 150];
    const box = (w, y, h) => {
        const pts = [
            [-w, y, -w],
            [w, y, -w],
            [w, y, w],
            [-w, y, w],
        ].map(([a, b, c]) => iso(a, b, c));
        const down = pts.map(([x, yy]) => [x, yy + h * 150]);
        return { top: pts, down };
    };
    const path = (pts) => "M" + pts.map((p) => p.join(",")).join("L") + "Z";
    const layers = [
        { w: 0.95, y: -0.55, h: 0.1, stroke: "hsl(220 15% 45%)" },
        { w: 0.56, y: -0.05, h: 0.09, stroke: "hsl(220 15% 55%)" },
        { w: 0.78, y: 0.5, h: 0.14, stroke: "hsl(220 25% 85%)" },
    ];
    return (
        <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <defs>
                <radialGradient id="cp-bg" cx="50%" cy="35%" r="70%">
                    <stop offset="0" stopColor="#141a26" />
                    <stop offset="1" stopColor="#05060a" />
                </radialGradient>
            </defs>
            <rect width="600" height="600" fill="url(#cp-bg)" />
            <ellipse cx="300" cy="470" rx="230" ry="60" fill="none" stroke="#ff6a1a" strokeOpacity=".18" />
            {layers.map((l, i) => {
                const { top, down } = box(l.w, l.y, l.h);
                return (
                    <g key={i} fill="none" stroke={l.stroke} strokeWidth="1.4">
                        <path d={path([top[1], top[2], down[2], down[1]])} fill="#07090d" />
                        <path d={path([top[2], top[3], down[3], down[2]])} fill="#0a0d13" />
                        <path d={path(top)} fill={i === 1 ? "#0b0e14" : "rgba(160,180,220,.05)"} />
                    </g>
                );
            })}
            {/* light guides on the die */}
            {[-0.33, -0.11, 0.11, 0.33].map((z, i) => {
                const a = iso(-0.5, -0.05, z);
                const b = iso(0.5, -0.05, z);
                return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#ff6a1a" strokeOpacity={0.35 + i * 0.15} strokeWidth="1.5" />;
            })}
        </svg>
    );
}
