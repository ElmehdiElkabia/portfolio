import { useEffect, useRef, useState } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import { featured } from "@/data/projects";
import { BlueprintFigure } from "./BlueprintFigure";

// Case-study sheet on blueprint paper, opened as a modal <dialog> (focus trapping, Esc and
// inert background come from the platform). Projects with a live demo get a "Shipped" stamp.
export function BlueprintDrawer({ project, onClose }) {
    const ref = useRef(null);
    const [drawn, setDrawn] = useState(false);

    useEffect(() => {
        const dlg = ref.current;
        if (!project || !dlg) return;
        if (!dlg.open) dlg.showModal();
        document.documentElement.style.overflow = "hidden";
        const id = requestAnimationFrame(() => setDrawn(true));
        return () => {
            cancelAnimationFrame(id);
            setDrawn(false);
            document.documentElement.style.overflow = "";
            if (dlg.open) dlg.close();
        };
    }, [project]);

    if (!project) return null;

    const sheetNo = featured.findIndex((p) => p.slug === project.slug) + 1;
    const live = Boolean(project.demo);
    const notes = [project.role, ...(project.highlights ?? [])].filter(Boolean);

    return (
        <dialog
            ref={ref}
            aria-labelledby="bp-title"
            onClose={onClose}
            onClick={(e) => e.target === ref.current && onClose()}
            className="bp-dialog m-0 ml-auto h-[100dvh] max-h-none w-full max-w-[1100px] p-0 bg-transparent text-[#e7f0f9] backdrop:bg-black/70 backdrop:backdrop-blur-sm"
        >
            <article className="bp-paper relative min-h-full overflow-hidden font-hand">
                <div className="relative z-10 flex flex-col min-h-[100dvh] p-5 md:p-10">
                    <header className="flex items-start justify-between gap-6 border-b border-[#e7f0f9]/40 pb-5">
                        <div>
                            <p className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-75">
                                Sheet {String(sheetNo).padStart(2, "0")} / {String(featured.length).padStart(2, "0")} · {project.category}
                            </p>
                            <h2 id="bp-title" className="mt-3 text-4xl md:text-6xl leading-none">
                                {project.title}
                            </h2>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded border border-[#e7f0f9]/50 hover:bg-[#e7f0f9]/10"
                            aria-label="Close case study"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </header>

                    <section className="relative mt-6" aria-label="Architecture figure">
                        <p className="text-xl">
                            FIG. 1 — <span className="opacity-90">{project.architecture.fig}</span>
                        </p>
                        <div className="mt-3 overflow-x-auto">
                            <div className="min-w-[640px]">
                                <BlueprintFigure arch={project.architecture} variant="sheet" drawn={drawn} title={`${project.title} architecture: ${project.architecture.fig}`} />
                            </div>
                        </div>
                        {live && (
                            <div className={`bp-stamp ${drawn ? "is-in" : ""}`} aria-hidden="true">
                                Shipped
                            </div>
                        )}
                    </section>

                    <div className="mt-auto pt-8 grid grid-cols-1 md:grid-cols-12 gap-6">
                        <section className="md:col-span-7 border border-[#e7f0f9]/50 p-5" aria-labelledby="bp-notes">
                            <h3 id="bp-notes" className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-80">
                                General notes
                            </h3>
                            <ol className="mt-3 space-y-2 text-lg leading-snug">
                                <li>
                                    <span className="opacity-60 mr-2">1.</span>
                                    {project.description}
                                </li>
                                {notes.map((h, i) => (
                                    <li key={h}>
                                        <span className="opacity-60 mr-2">{i + 2}.</span>
                                        {h}
                                    </li>
                                ))}
                            </ol>
                        </section>

                        <section className="md:col-span-5 border border-[#e7f0f9]/50 font-mono text-xs" aria-label="Title block">
                            <dl className="grid grid-cols-[7rem_1fr]">
                                {[
                                    ["Project", project.title],
                                    ["Category", project.category],
                                    ...(project.team ? [["Team", project.team]] : []),
                                    ["Stack", project.technologies.join(" · ")],
                                    ["Status", live ? "Live demo" : "Source only"],
                                ].map(([k, v]) => (
                                    <div key={k} className="contents">
                                        <dt className="border-b border-r border-[#e7f0f9]/40 px-3 py-2 uppercase tracking-[0.15em] opacity-70">{k}</dt>
                                        <dd className="border-b border-[#e7f0f9]/40 px-3 py-2">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                            <div className="flex flex-wrap gap-2 p-3">
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded border border-[#e7f0f9]/60 px-3 py-2 hover:bg-[#e7f0f9]/10"
                                    aria-label={`View ${project.title} source code on GitHub`}
                                >
                                    <Github className="h-4 w-4" /> Code
                                </a>
                                {live && (
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded bg-[#e7f0f9] px-3 py-2 text-[#18336b] hover:bg-white"
                                        aria-label={`Open ${project.title} live demo`}
                                    >
                                        <ExternalLink className="h-4 w-4" /> Live demo
                                    </a>
                                )}
                            </div>
                        </section>
                    </div>
                </div>
            </article>
        </dialog>
    );
}
