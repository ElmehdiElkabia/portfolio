import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { clientWork } from "@/data/projects";
import { cn } from "@/lib/utils";

// Tabletop: the three commercial demos as printed paper cards on a sunlit desk.
// Cards lift toward the light on hover/focus; a small pixel helper hops to the active card.

const SPRITE = [
    "..XXXX..",
    ".XXXXXX.",
    "XX.XX.XX",
    "XXXXXXXX",
    "XXXXXXXX",
    ".X.XX.X.",
    "X......X",
];

function PixelHelper() {
    return (
        <svg viewBox="0 0 8 7" className="pixel-helper h-7 w-8" aria-hidden="true" shapeRendering="crispEdges">
            {SPRITE.flatMap((row, y) =>
                row.split("").map((c, x) =>
                    c === "X" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#ff6a1a" /> : null
                )
            )}
        </svg>
    );
}

function PrintedCard({ project, active, onActivate }) {
    const { tone, sections } = project.print;
    return (
        <article
            onMouseEnter={onActivate}
            onFocus={onActivate}
            className={cn("desk-card relative rounded-[14px] bg-[#fdfcf8] text-[#1c1a17] p-4", active && "is-active")}
        >
            {active && (
                <div className="absolute -top-9 left-6">
                    <PixelHelper />
                </div>
            )}
            {/* printed interface */}
            <div className="rounded-md border border-[#e6e1d6] overflow-hidden" aria-hidden="true">
                <div className="flex items-center justify-between px-3 py-2 border-b border-[#e6e1d6]">
                    <span className="font-display text-[11px] font-semibold tracking-tight">{project.title.split(" — ")[0]}</span>
                    <span className="flex gap-2 font-mono text-[8px] uppercase tracking-[0.15em] text-[#7a746a]">
                        {sections.map((s) => (
                            <span key={s}>{s}</span>
                        ))}
                    </span>
                </div>
                <div className="relative h-28" style={{ background: tone }}>
                    <div className="absolute left-3 bottom-3 space-y-1.5">
                        <div className="h-2.5 w-28 rounded-sm bg-white/90" />
                        <div className="h-1.5 w-20 rounded-sm bg-white/60" />
                        <div className="mt-2 h-4 w-14 rounded-sm bg-white" />
                    </div>
                    <div className="absolute right-3 top-3 grid grid-cols-2 gap-1.5">
                        {[0, 1, 2, 3].map((i) => (
                            <div key={i} className="h-6 w-8 rounded-sm bg-white/20" />
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-2 p-3">
                    {sections.map((s) => (
                        <div key={s} className="space-y-1">
                            <div className="h-8 rounded-sm bg-[#efebe2]" />
                            <div className="h-1 w-3/4 rounded-sm bg-[#d9d3c6]" />
                        </div>
                    ))}
                </div>
            </div>

            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#7a746a]">{project.category}</p>
            <h4 className="mt-1 font-display text-xl font-semibold tracking-tight">{project.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-[#4a463f]">{project.description}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
                {project.technologies.map((t) => (
                    <li key={t} className="rounded border border-[#e0dacd] px-1.5 py-0.5 font-mono text-[10px] text-[#5d584f]">
                        {t}
                    </li>
                ))}
            </ul>
            <div className="mt-4 flex gap-2">
                <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#1c1a17] px-3 py-2 text-sm text-[#fdfcf8] hover:bg-black focus-visible:outline-[#c2410c]"
                    aria-label={`Open ${project.title} live demo`}
                >
                    <ExternalLink className="h-4 w-4" /> Live demo
                </a>
                <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[#d9d3c6] px-3 py-2 text-sm hover:border-[#1c1a17] focus-visible:outline-[#c2410c]"
                    aria-label={`View ${project.title} source code on GitHub`}
                >
                    <Github className="h-4 w-4" /> Code
                </a>
            </div>
        </article>
    );
}

export function ClientDesk() {
    const [active, setActive] = useState(0);
    return (
        <div className="desk relative rounded-2xl p-5 sm:p-8 md:p-12 overflow-hidden">
            <div className="desk-mat relative rounded-xl p-5 sm:p-8">
                <div className="desk-plane grid gap-10 md:gap-8 md:grid-cols-3 pt-8">
                    {clientWork.map((p, i) => (
                        <PrintedCard key={p.slug} project={p} active={active === i} onActivate={() => setActive(i)} />
                    ))}
                </div>
            </div>
        </div>
    );
}
