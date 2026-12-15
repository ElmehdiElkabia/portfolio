import { cn } from "@/lib/utils";

// Architecture figure drawn in drafting order (Blueprint style): centre line → frame → boxes →
// connectors → labels. Each stroke uses pathLength=1 so CSS can draw it on with a dash offset.
//   variant "sheet": white line work for the blueprint drawer
//   variant "panel": theme-coloured lines for the preview panels

const NODE_H = 58;

function anchor(n, side) {
    const cx = n.x + n.w / 2;
    const cy = n.y + NODE_H / 2;
    if (side === "r") return [n.x + n.w, cy];
    if (side === "l") return [n.x, cy];
    if (side === "t") return [cx, n.y];
    return [cx, n.y + NODE_H];
}

// Orthogonal (0/90°) routing between two boxes.
function route(a, b) {
    const acx = a.x + a.w / 2;
    const bcx = b.x + b.w / 2;
    const horizontal = Math.abs(bcx - acx) > (a.w + b.w) / 2 + 8;
    if (horizontal) {
        const [x1, y1] = anchor(a, bcx > acx ? "r" : "l");
        const [x2, y2] = anchor(b, bcx > acx ? "l" : "r");
        if (Math.abs(y1 - y2) < 1) return [[x1, y1], [x2, y2]];
        const mx = Math.round((x1 + x2) / 2);
        return [[x1, y1], [mx, y1], [mx, y2], [x2, y2]];
    }
    const down = b.y > a.y;
    const [x1, y1] = anchor(a, down ? "b" : "t");
    const [x2, y2] = anchor(b, down ? "t" : "b");
    if (Math.abs(x1 - x2) < 1) return [[x1, y1], [x2, y2]];
    const my = Math.round((y1 + y2) / 2);
    return [[x1, y1], [x1, my], [x2, my], [x2, y2]];
}

const toD = (pts) => "M" + pts.map(([x, y]) => `${x},${y}`).join(" L");

export function BlueprintFigure({ arch, variant = "sheet", drawn = true, className, title }) {
    const byId = Object.fromEntries(arch.nodes.map((n) => [n.id, n]));
    const sheet = variant === "sheet";
    const ink = sheet ? "#e7f0f9" : "currentColor";
    const fill = sheet ? "rgba(24,51,107,.85)" : "hsl(var(--surface-2))";
    const mainY = arch.nodes[0].y + NODE_H / 2;
    let step = 0;
    const d = () => `${(step++) * 70}ms`;

    return (
        <svg
            viewBox="0 0 840 340"
            role="img"
            aria-label={title ?? `Architecture: ${arch.fig}`}
            className={cn("bp-fig w-full h-auto", drawn && "is-drawn", sheet ? "bp-sheet" : "bp-panel", className)}
        >
            <defs>
                <marker id={`ah-${variant}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M0,1 L9,5 L0,9" fill="none" stroke={ink} strokeWidth="1.3" />
                </marker>
            </defs>

            {/* 1. centre line */}
            <path className="bp-stroke" style={{ "--d": d() }} d={`M8,${mainY} L832,${mainY}`} stroke={ink} strokeOpacity=".35" strokeWidth=".8" strokeDasharray="22 5 3 5" pathLength="1" fill="none" />

            {/* 2. frame (e.g. docker network) */}
            {arch.frame && (
                <g>
                    <rect
                        className="bp-stroke"
                        style={{ "--d": d() }}
                        x={arch.frame.x}
                        y={arch.frame.y}
                        width={arch.frame.w}
                        height={arch.frame.h}
                        rx="6"
                        fill="none"
                        stroke={ink}
                        strokeOpacity=".55"
                        strokeWidth="1"
                        strokeDasharray="10 4 2 4"
                        pathLength="1"
                    />
                    <text className="bp-label" style={{ "--d": d() }} x={arch.frame.x + 12} y={arch.frame.y + 18} fill={ink} fontSize="12" opacity=".75">
                        {arch.frame.label.toUpperCase()}
                    </text>
                </g>
            )}

            {/* 3. boxes */}
            {arch.nodes.map((n) => (
                <rect
                    key={n.id}
                    className="bp-stroke bp-box"
                    style={{ "--d": d() }}
                    x={n.x}
                    y={n.y}
                    width={n.w}
                    height={NODE_H}
                    rx="4"
                    fill={fill}
                    stroke={ink}
                    strokeWidth={n.dashed ? 1 : 1.6}
                    strokeDasharray={n.dashed ? "5 4" : undefined}
                    pathLength="1"
                />
            ))}

            {/* 4. connectors */}
            {arch.edges.map(([a, b, kind], i) => (
                <path
                    key={i}
                    className="bp-stroke"
                    style={{ "--d": d() }}
                    d={toD(route(byId[a], byId[b]))}
                    fill="none"
                    stroke={ink}
                    strokeWidth="1.2"
                    pathLength="1"
                    markerEnd={`url(#ah-${variant})`}
                    markerStart={kind === "both" ? `url(#ah-${variant})` : undefined}
                />
            ))}

            {/* 5. labels */}
            {arch.nodes.map((n) => (
                <g key={n.id} className="bp-label" style={{ "--d": d() }}>
                    <text x={n.x + n.w / 2} y={n.y + (n.sub ? 25 : 34)} textAnchor="middle" fill={ink} fontSize="15" className="bp-title">
                        {n.label}
                    </text>
                    {n.sub && (
                        <text x={n.x + n.w / 2} y={n.y + 44} textAnchor="middle" fill={ink} fontSize="11" opacity=".7" className="bp-sub">
                            {n.sub}
                        </text>
                    )}
                </g>
            ))}
        </svg>
    );
}
