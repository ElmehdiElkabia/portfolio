import { useEffect, useMemo, useState } from "react";
import { projects } from "@/data/projects";
import { skillCategories, projectsForSkill, projectsForCategory } from "@/data/skills";
import { useInView, useReducedMotion } from "@/hooks/motion";
import { cn } from "@/lib/utils";

// Top-down PCB (Circuit Board style). Categories are components (U1–U6) with their skills as
// silkscreen pins; projects are gold pads. A trace exists only where a project's own technology
// list names the skill. Vertical runs are top copper, horizontal runs bottom copper, joined by
// vias, so routes never cross on one layer. Selecting a skill sends current to its projects.

const PAL = {
    laminate: "#05190f",
    pour: "#0f4a30",
    rim: "#2f8a5c",
    trace: "#2a7a52",
    gold: "#d9b25b",
    silk: "#f2eee1",
    current: "#ff9a3c",
};

const W = 1200;
const CHIP_W = 172;
const CHIP_GAP = (W - 48 * 2 - CHIP_W * 6) / 5;
const CHIP_Y = 56;
const PIN_H = 21;
const CH_Y0 = 392; // first routing channel
const CH_STEP = 15;
const PAD_ROW = [560, 640];

const short = (t) => t.split(" — ")[0];

function useLayout() {
    return useMemo(() => {
        const chips = skillCategories.map((c, i) => {
            const x = 48 + i * (CHIP_W + CHIP_GAP);
            const h = 50 + c.skills.length * PIN_H;
            return { ...c, i, x, y: CHIP_Y, w: CHIP_W, h, linked: projectsForCategory(c) };
        });
        const used = projects.filter((p) => chips.some((c) => c.linked.includes(p.slug)));
        const span = W - 120;
        const pads = used.map((p, j) => ({
            slug: p.slug,
            label: short(p.title),
            x: 60 + (j + 0.5) * (span / used.length),
            y: PAD_ROW[j % 2],
        }));
        const padBy = Object.fromEntries(pads.map((p) => [p.slug, p]));
        const traces = [];
        chips.forEach((c) => {
            const n = c.linked.length;
            c.linked.forEach((slug, k) => {
                const pad = padBy[slug];
                const sx = c.x + 16 + (n === 1 ? (c.w - 32) / 2 : (k * (c.w - 32)) / (n - 1));
                const sy = c.y + c.h;
                const cy = CH_Y0 + c.i * CH_STEP;
                const px = pad.x + (c.i - 2.5) * 3;
                traces.push({
                    id: `${c.id}-${slug}`,
                    cat: c.id,
                    slug,
                    top1: `M${sx},${sy} L${sx},${cy}`,
                    bottom: `M${sx},${cy} L${px},${cy}`,
                    top2: `M${px},${cy} L${px},${pad.y - 9}`,
                    vias: [
                        [sx, cy],
                        [px, cy],
                    ],
                    d: `M${sx},${sy} L${sx},${cy} L${px},${cy} L${px},${pad.y - 9}`,
                });
            });
        });
        const H = PAD_ROW[1] + 70;
        return { chips, pads, traces, H };
    }, []);
}

export function CircuitBoard() {
    const { chips, pads, traces, H } = useLayout();
    const reduced = useReducedMotion();
    const [ref, inView] = useInView({ once: false, rootMargin: "0px" });
    const [sel, setSel] = useState(null); // { cat, skill? }
    const [touched, setTouched] = useState(false);

    // Idle demo: cycle through components until the visitor interacts.
    useEffect(() => {
        if (touched || reduced || !inView) return;
        let i = 0;
        setSel({ cat: chips[0].id });
        const id = setInterval(() => {
            i = (i + 1) % chips.length;
            setSel({ cat: chips[i].id });
        }, 2600);
        return () => clearInterval(id);
    }, [touched, reduced, inView, chips]);

    const litProjects = useMemo(() => {
        if (!sel) return new Set();
        if (sel.skill) return new Set(projectsForSkill(sel.skill));
        return new Set(chips.find((c) => c.id === sel.cat).linked);
    }, [sel, chips]);

    const choose = (cat, skill) => {
        setTouched(true);
        setSel({ cat, skill });
    };

    const announce = sel?.skill
        ? `${sel.skill}: ${litProjects.size ? [...litProjects].map((s) => short(projects.find((p) => p.slug === s).title)).join(", ") : "no listed project yet"}`
        : "";

    return (
        <div ref={ref}>
            <div className="pcb rounded-2xl p-2 md:p-3" style={{ background: PAL.laminate }}>
                <svg viewBox={`0 0 ${W} ${H}`} className="block w-full h-auto" role="group" aria-label="Skills board. Select a skill to see the projects that use it.">
                    <defs>
                        <filter id="pcb-glow" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="3.2" result="b" />
                            <feMerge>
                                <feMergeNode in="b" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                        <pattern id="pcb-weave" width="8" height="8" patternUnits="userSpaceOnUse">
                            <path d="M0,4 H8 M4,0 V8" stroke="#ffffff" strokeOpacity=".018" strokeWidth="2" />
                        </pattern>
                        <pattern id="pcb-stitch" width="40" height="40" patternUnits="userSpaceOnUse">
                            <circle cx="20" cy="20" r="2.4" fill={PAL.gold} fillOpacity=".35" />
                            <circle cx="20" cy="20" r="1" fill={PAL.laminate} />
                        </pattern>
                    </defs>

                    {/* pour + weave + stitching vias */}
                    <rect x="6" y="6" width={W - 12} height={H - 12} rx="14" fill={PAL.pour} stroke={PAL.rim} strokeWidth="1.5" />
                    <rect x="6" y="6" width={W - 12} height={H - 12} rx="14" fill="url(#pcb-weave)" />
                    <rect x="20" y={CH_Y0 - 22} width={W - 40} height="8" fill="url(#pcb-stitch)" opacity=".7" />
                    {[
                        [26, 26],
                        [W - 26, 26],
                        [26, H - 26],
                        [W - 26, H - 26],
                    ].map(([x, y], i) => (
                        <g key={i}>
                            <circle cx={x} cy={y} r="9" fill={PAL.laminate} stroke={PAL.gold} strokeWidth="2.5" />
                        </g>
                    ))}
                    <text x={W - 48} y={H - 22} textAnchor="end" fill={PAL.silk} fontSize="11" fontFamily="JetBrains Mono" letterSpacing="2" opacity=".75">
                        EE-STACK · REV {new Date().getFullYear()}
                    </text>

                    {/* traces: idle copper (clearance channel + copper) */}
                    {traces.map((t) => (
                        <g key={t.id}>
                            <path d={t.d} fill="none" stroke={PAL.laminate} strokeWidth="7" strokeLinejoin="miter" />
                            <path d={t.top1} fill="none" stroke={PAL.trace} strokeWidth="2.6" />
                            <path d={t.bottom} fill="none" stroke={PAL.trace} strokeWidth="2.6" strokeOpacity=".55" />
                            <path d={t.top2} fill="none" stroke={PAL.trace} strokeWidth="2.6" />
                        </g>
                    ))}
                    {traces.map((t) =>
                        t.vias.map(([x, y], k) => <circle key={`${t.id}-v${k}`} cx={x} cy={y} r="3.4" fill={PAL.gold} stroke={PAL.laminate} strokeWidth="1" />)
                    )}

                    {/* lit traces: DC stream (lit body + travelling dashes) */}
                    <g filter="url(#pcb-glow)">
                        {traces
                            .filter((t) => sel && (sel.skill ? litProjects.has(t.slug) && t.cat === sel.cat : t.cat === sel.cat))
                            .map((t) => (
                                <g key={`lit-${t.id}-${sel.skill ?? ""}`}>
                                    <path d={t.d} fill="none" stroke={PAL.current} strokeOpacity=".45" strokeWidth="2.6" pathLength="1" className="pcb-energise" />
                                    <path d={t.d} fill="none" stroke="#fff3df" strokeWidth="1.6" strokeDasharray="10 26" className={reduced ? "" : "pcb-stream"} />
                                </g>
                            ))}
                    </g>

                    {/* components */}
                    {chips.map((c) => {
                        const active = sel?.cat === c.id;
                        return (
                            <g key={c.id}>
                                <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="4" fill="#0b0d10" stroke={active ? PAL.current : "#1d2127"} strokeWidth={active ? 1.5 : 1} />
                                <rect x={c.x - 7} y={c.y - 7} width={c.w + 14} height={c.h + 14} rx="6" fill="none" stroke={PAL.silk} strokeOpacity=".6" strokeWidth="1" />
                                <circle cx={c.x + 10} cy={c.y + 10} r="2.5" fill={PAL.silk} fillOpacity=".7" />
                                <text x={c.x} y={c.y - 14} fill={PAL.silk} fontSize="12" fontFamily="JetBrains Mono" letterSpacing="1.5">
                                    {c.id}
                                </text>
                                <g
                                    role="button"
                                    tabIndex={0}
                                    aria-pressed={active && !sel?.skill}
                                    aria-label={`${c.title}: show all linked projects`}
                                    className="pcb-hit"
                                    onMouseEnter={() => choose(c.id)}
                                    onFocus={() => choose(c.id)}
                                    onClick={() => choose(c.id)}
                                >
                                    <rect x={c.x} y={c.y} width={c.w} height="40" fill="transparent" />
                                    <text x={c.x + 20} y={c.y + 26} fill={PAL.silk} fontSize="13" fontFamily="Inter Tight" fontWeight="600">
                                        {c.title}
                                    </text>
                                </g>
                                <line x1={c.x + 10} x2={c.x + c.w - 10} y1={c.y + 40} y2={c.y + 40} stroke="#1d2127" />
                                {c.skills.map((s, k) => {
                                    const y = c.y + 46 + k * PIN_H;
                                    const on = active && sel?.skill === s;
                                    const hasLinks = projectsForSkill(s).length > 0;
                                    return (
                                        <g
                                            key={s}
                                            role="button"
                                            tabIndex={0}
                                            aria-pressed={on}
                                            aria-label={`${s}${hasLinks ? "" : " (no listed project)"}`}
                                            className="pcb-hit"
                                            onMouseEnter={() => choose(c.id, s)}
                                            onFocus={() => choose(c.id, s)}
                                            onClick={() => choose(c.id, s)}
                                            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), choose(c.id, s))}
                                        >
                                            <rect x={c.x + 2} y={y} width={c.w - 4} height={PIN_H} fill={on ? "rgba(255,154,60,.14)" : "transparent"} />
                                            <rect x={c.x - 7} y={y + 7} width="7" height="7" fill={PAL.gold} opacity={hasLinks ? 1 : 0.4} />
                                            <text x={c.x + 14} y={y + 15} fill={on ? PAL.current : PAL.silk} fillOpacity={on ? 1 : 0.82} fontSize="11.5" fontFamily="JetBrains Mono">
                                                {s.length > 20 ? s.slice(0, 19) + "…" : s}
                                            </text>
                                        </g>
                                    );
                                })}
                            </g>
                        );
                    })}

                    {/* project pads */}
                    {pads.map((p) => {
                        const lit = litProjects.has(p.slug);
                        return (
                            <g key={p.slug}>
                                <rect
                                    x={p.x - 13}
                                    y={p.y - 9}
                                    width="26"
                                    height="18"
                                    rx="2"
                                    fill={lit ? PAL.current : PAL.gold}
                                    stroke={PAL.laminate}
                                    strokeWidth="1.5"
                                    filter={lit ? "url(#pcb-glow)" : undefined}
                                    className={lit ? "pcb-flash" : ""}
                                />
                                <circle cx={p.x} cy={p.y} r="3" fill={PAL.laminate} />
                                <text x={p.x} y={p.y + 26} textAnchor="middle" fill={PAL.silk} fillOpacity={lit ? 1 : 0.6} fontSize="11" fontFamily="JetBrains Mono">
                                    {p.label.toUpperCase()}
                                </text>
                            </g>
                        );
                    })}
                </svg>
            </div>
            <p className="sr-only" aria-live="polite">
                {announce}
            </p>
        </div>
    );
}

// Narrow screens: the same data as stacked components; tap a skill to see its projects.
export function CircuitList() {
    const [sel, setSel] = useState(null);
    return (
        <div className="space-y-6">
            {skillCategories.map((c) => (
                <div key={c.id} className="rounded-xl p-4 text-[#f2eee1]" style={{ background: "#0f4a30", boxShadow: "inset 0 0 0 1px #2f8a5c" }}>
                    <p className="font-mono text-[11px] tracking-[0.15em]">
                        {c.id} · <span className="font-display font-semibold tracking-normal text-sm">{c.title}</span>
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                        {c.skills.map((s) => {
                            const on = sel === s;
                            return (
                                <button
                                    key={s}
                                    type="button"
                                    aria-pressed={on}
                                    onClick={() => setSel(on ? null : s)}
                                    className={cn(
                                        "rounded border px-2 py-1 font-mono text-[11px]",
                                        on ? "border-[#ff9a3c] bg-[#ff9a3c] text-[#1a0d00]" : "border-[#f2eee1]/40 bg-[#0b0d10]/40"
                                    )}
                                >
                                    {s}
                                </button>
                            );
                        })}
                    </div>
                    {sel && c.skills.includes(sel) && (
                        <p className="mt-3 font-mono text-[11px] text-[#ff9a3c]" aria-live="polite">
                            → {projectsForSkill(sel).map((slug) => short(projects.find((p) => p.slug === slug).title)).join(", ") || "no listed project yet"}
                        </p>
                    )}
                </div>
            ))}
        </div>
    );
}
