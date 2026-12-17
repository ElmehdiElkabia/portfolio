import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { concepts } from "@/data/projects";
import { Reveal } from "@/components/motion/Reveal";
import { useInView, useReducedMotion } from "@/hooks/motion";
import { cn } from "@/lib/utils";

// Each site renders at desktop width (1440px), scaled down to fit the card. Hovering scrolls
// slowly through the page. The iframe loads only when the card comes near the viewport.
const SITE_W = 1440;
const SITE_H = 900;
const PAGE_H = 2600;

function LivePreview({ project }) {
    const boxRef = useRef(null);
    const [scale, setScale] = useState(0.25);
    const [loaded, setLoaded] = useState(false);
    const [hover, setHover] = useState(false);
    const [viewRef, inView] = useInView({ rootMargin: "300px 0px" });
    const reduced = useReducedMotion();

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
            className="surface relative block overflow-hidden rounded-xl transition-colors hover:border-foreground/30"
            style={{ aspectRatio: `${SITE_W} / ${SITE_H}` }}
        >
            <div ref={boxRef} className="absolute inset-0">
                {!loaded && (
                    <span className="absolute inset-0 grid place-items-center label">{new URL(project.demo).host}</span>
                )}
                {inView && (
                    <iframe
                        src={project.demo}
                        title={`${project.title} live preview`}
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
                            transform: `scale(${scale}) translateY(${hover && !reduced ? -(PAGE_H - SITE_H) : 0}px)`,
                            transition: hover
                                ? "transform 7s cubic-bezier(.45,0,.25,1), opacity .5s"
                                : "transform 1.2s cubic-bezier(.7,0,.2,1), opacity .5s",
                        }}
                    />
                )}
            </div>
            {/* Link sits above the iframe: an iframe can't be nested inside <a>. */}
            <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open the live ${project.title} site`}
                className="absolute inset-0 rounded-xl"
            />
        </div>
    );
}

export function ConceptSites() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-14">
            {concepts.map((p, i) => (
                <Reveal as="article" key={p.slug} delay={i * 80} className="flex flex-col">
                    <LivePreview project={p} />
                    <p className="mt-5 label">{p.category}</p>
                    <h4 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em]">{p.title}</h4>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                    <p className="mt-3 font-mono text-[11px] text-muted-foreground">{p.technologies.join(" · ")}</p>
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 link-underline" aria-label={`Visit the ${p.title} site`}>
                            Visit site <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                        <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground link-underline" aria-label={`${p.title} source code on GitHub`}>
                            <Github className="h-4 w-4" aria-hidden="true" /> Code
                        </a>
                    </div>
                </Reveal>
            ))}
        </div>
    );
}
