import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { useInView } from "@/hooks/motion";
import { cn } from "@/lib/utils";
import { BlueprintFigure } from "./BlueprintFigure";

// A featured project: text on one side, its architecture figure on the other.
// The figure is a shortcut to the same case-study sheet as the "Open case study" button.
export function FeaturedProject({ project, index, total, onOpen }) {
    const [panelRef, panelIn] = useInView({ rootMargin: "0px 0px -20% 0px" });
    const flip = index % 2 === 1;

    return (
        <article className="grid grid-cols-12 gap-x-6 gap-y-8 items-center py-14 md:py-20 border-t border-border first:border-t-0">
            <div className={cn("col-span-12 lg:col-span-5", flip && "lg:order-2 lg:col-start-8")}>
                <Reveal as="p" className="label flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-signal-ink tabular whitespace-nowrap">
                        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="h-px w-8 bg-border" />
                    <span className="whitespace-nowrap">{project.category}</span>
                    {project.team && <span className="whitespace-nowrap text-foreground/70">· {project.team}</span>}
                </Reveal>
                <Reveal as="h3" delay={60} className="mt-5 font-display text-4xl md:text-5xl font-semibold tracking-[-0.04em] leading-[1]">
                    {project.title}
                </Reveal>
                <Reveal as="p" delay={120} className="mt-5 text-muted-foreground leading-relaxed">
                    {project.description}
                </Reveal>
                {project.role && (
                    <Reveal as="p" delay={150} className="mt-4 border-l-2 border-signal pl-4 text-sm leading-relaxed">
                        {project.role}
                    </Reveal>
                )}
                {project.highlights && (
                    <Reveal as="ul" delay={180} className="mt-6 space-y-2 text-sm">
                        {project.highlights.map((h) => (
                            <li key={h} className="flex gap-3">
                                <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-signal" />
                                {h}
                            </li>
                        ))}
                    </Reveal>
                )}
                <Reveal delay={220} className="mt-6 flex flex-wrap gap-1.5">
                    {project.technologies.map((t) => (
                        <span key={t} className="chip">
                            {t}
                        </span>
                    ))}
                </Reveal>
                <Reveal delay={260} className="mt-8 flex flex-wrap gap-3">
                    <button type="button" onClick={() => onOpen(project.slug)} className="btn-signal" aria-haspopup="dialog">
                        Open case study <ArrowUpRight />
                    </button>
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-ghost" aria-label={`View ${project.title} source code on GitHub`}>
                        <Github /> Code
                    </a>
                    {project.demo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-ghost" aria-label={`Open ${project.title} live demo`}>
                            <ExternalLink /> Live demo
                        </a>
                    )}
                </Reveal>
            </div>

            <div ref={panelRef} className={cn("col-span-12 lg:col-span-7", flip && "lg:order-1")}>
                <button
                    type="button"
                    onClick={() => onOpen(project.slug)}
                    className="group relative block w-full text-left surface rounded-xl overflow-hidden transition-colors duration-300 hover:border-foreground/30"
                    aria-label={`Open the ${project.title} case study`}
                    tabIndex={-1}
                >
                    <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
                        <span className="label">Fig. {index + 1} · {project.architecture.fig}</span>
                    </div>
                    <div className="p-4 md:p-8 text-foreground/80">
                        <BlueprintFigure arch={project.architecture} variant="panel" drawn={panelIn} className="font-mono" />
                    </div>
                    <span className="absolute bottom-3 right-4 label opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                        Open case study ↗
                    </span>
                </button>
            </div>
        </article>
    );
}
