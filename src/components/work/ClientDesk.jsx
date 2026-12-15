import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { clientWork } from "@/data/projects";
import { Reveal } from "@/components/motion/Reveal";
import { useInView, useReducedMotion } from "@/hooks/motion";
import { cn } from "@/lib/utils";

// Client work: the real, live websites shown in a browser frame. Each site renders at a
// desktop width (1440px) and is scaled down to fit; hovering scrolls slowly through the page.
const SITE_W = 1440;
const SITE_H = 900;
const PAGE_H = 2600; // how much of the page is rendered for the hover scroll

function LivePreview({ project }) {
    const boxRef = useRef(null);
    const [scale, setScale] = useState(0.4);
    const [loaded, setLoaded] = useState(false);
    const [hover, setHover] = useState(false);
    const [viewRef, inView] = useInView({ rootMargin: "300px 0px" });
    const reduced = useReducedMotion();
    const host = new URL(project.demo).host;

    useEffect(() => {
        const el = boxRef.current;
        if (!el) return;
        const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / SITE_W));
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    return (
        <div
            ref={viewRef}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            className="surface rounded-xl overflow-hidden"
        >
            {/* browser chrome */}
            <div className="flex items-center gap-3 border-b border-border px-4 py-2.5">
                <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                </div>
                <div className="flex-1 truncate rounded-md bg-background/60 border border-border px-3 py-1 font-mono text-[11px] text-muted-foreground">
                    {host}
                </div>
            </div>

            <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open the live ${project.title} website`}
                className="relative block overflow-hidden bg-surface-2"
                style={{ aspectRatio: `${SITE_W} / ${SITE_H}` }}
            >
                <div ref={boxRef} className="absolute inset-0">
                    {!loaded && (
                        <div className="absolute inset-0 grid place-items-center">
                            <span className="label">Loading live site…</span>
                        </div>
                    )}
                    {inView && (
                        <iframe
                            src={project.demo}
                            title={`${project.title} — live preview`}
                            loading="lazy"
                            scrolling="no"
                            tabIndex={-1}
                            aria-hidden="true"
                            sandbox="allow-scripts allow-same-origin"
                            onLoad={() => setLoaded(true)}
                            className={cn("pointer-events-none absolute left-0 top-0 origin-top-left border-0", loaded ? "opacity-100" : "opacity-0")}
                            style={{
                                width: SITE_W,
                                height: PAGE_H,
                                // Slow scroll through the page on hover; quick return on leave.
                                transform: `scale(${scale}) translateY(${hover && !reduced ? -(PAGE_H - SITE_H) : 0}px)`,
                                transition: hover
                                    ? "transform 7s cubic-bezier(.45,0,.25,1), opacity .5s"
                                    : "transform 1.2s cubic-bezier(.7,0,.2,1), opacity .5s",
                            }}
                        />
                    )}
                </div>
            </a>
        </div>
    );
}

export function ClientDesk() {
    return (
        <div className="space-y-16 md:space-y-24">
            {clientWork.map((p, i) => (
                <article key={p.slug} className="grid grid-cols-12 gap-x-6 gap-y-6 items-start">
                    <Reveal className="col-span-12 lg:col-span-8">
                        <LivePreview project={p} />
                    </Reveal>

                    <div className="col-span-12 lg:col-span-4 lg:pt-2">
                        <Reveal as="p" className="label flex items-center gap-3">
                            <span className="text-signal-ink tabular">{String(i + 1).padStart(2, "0")}</span>
                            <span aria-hidden="true" className="h-px w-6 bg-border" />
                            {p.category}
                        </Reveal>
                        <Reveal as="h4" delay={60} className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] leading-tight">
                            {p.title}
                        </Reveal>
                        <Reveal as="p" delay={120} className="mt-4 text-muted-foreground leading-relaxed">
                            {p.description}
                        </Reveal>
                        <Reveal delay={160} className="mt-5 flex flex-wrap gap-1.5">
                            {p.technologies.map((t) => (
                                <span key={t} className="chip">
                                    {t}
                                </span>
                            ))}
                        </Reveal>
                        <Reveal delay={200} className="mt-7 flex flex-wrap gap-3">
                            <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn-signal" aria-label={`Open ${p.title} live demo`}>
                                Visit site <ArrowUpRight />
                            </a>
                            <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-ghost" aria-label={`View ${p.title} source code on GitHub`}>
                                <Github /> Code
                            </a>
                        </Reveal>
                    </div>
                </article>
            ))}
        </div>
    );
}
