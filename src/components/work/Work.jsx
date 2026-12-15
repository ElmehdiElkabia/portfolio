import { useCallback, useEffect, useRef, useState } from "react";
import { Github } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { featured, findProject } from "@/data/projects";
import { profile } from "@/data/profile";
import { FeaturedProject } from "./FeaturedProject";
import { BlueprintDrawer } from "./BlueprintDrawer";
import { ClientDesk } from "./ClientDesk";
import { SystemsArchive } from "./SystemsArchive";

// Case studies are deep-linkable: #work/<slug> opens the sheet; Back closes it.
const slugFromHash = () => {
    const m = window.location.hash.match(/^#work\/([\w-]+)$/);
    return m && findProject(m[1])?.architecture ? m[1] : null;
};

function SubHead({ n, title, note }) {
    return (
        <div className="grid grid-cols-12 gap-6 mt-28 mb-10 items-end">
            <Reveal as="p" className="col-span-12 md:col-span-3 label">
                <span className="text-signal-ink">{n}</span>
            </Reveal>
            <div className="col-span-12 md:col-span-9">
                <Reveal as="h3" className="font-display text-3xl md:text-4xl font-semibold tracking-[-0.03em]">
                    {title}
                </Reveal>
                {note && (
                    <Reveal as="p" delay={80} className="mt-3 max-w-2xl text-muted-foreground">
                        {note}
                    </Reveal>
                )}
            </div>
        </div>
    );
}

export default function Work() {
    const [openSlug, setOpenSlug] = useState(() => (typeof window !== "undefined" ? slugFromHash() : null));
    const pushed = useRef(false);
    const opener = useRef(null);

    useEffect(() => {
        const sync = () => setOpenSlug(slugFromHash());
        window.addEventListener("popstate", sync);
        window.addEventListener("hashchange", sync);
        return () => {
            window.removeEventListener("popstate", sync);
            window.removeEventListener("hashchange", sync);
        };
    }, []);

    const open = useCallback((slug) => {
        opener.current = document.activeElement;
        history.pushState(null, "", `#work/${slug}`);
        pushed.current = true;
        setOpenSlug(slug);
    }, []);

    const close = useCallback(() => {
        if (!slugFromHash()) {
            // Already closed by Back / a hash change.
            setOpenSlug(null);
            return;
        }
        if (pushed.current) {
            pushed.current = false;
            history.back(); // popstate → sync closes it
        } else {
            history.replaceState(null, "", "#work");
            setOpenSlug(null);
        }
        requestAnimationFrame(() => opener.current?.focus?.());
    }, []);

    return (
        <Section
            id="work"
            index="01"
            kicker="Selected work"
            title="Things I've built — from syscalls to shipped products."
            intro="A selection of my work across commercial website concepts, full-stack applications, systems programming, networking, and infrastructure."
        >
            <div>
                {featured.map((p, i) => (
                    <FeaturedProject key={p.slug} project={p} index={i} total={featured.length} onOpen={open} />
                ))}
            </div>

            <SubHead n="01.2 — Client work" title="Commercial website concepts" note="Responsive website concepts for hospitality and fitness brands, each with a live demo." />
            <ClientDesk />

            <SubHead n="01.3 — Systems archive" title="Low-level C at 1337" note="Processes, pipes, threads, memory and algorithms. Select a row to expand it." />
            <SystemsArchive />

            <Reveal className="mt-20 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-border pt-10">
                <p className="text-muted-foreground">Want to see more of my work?</p>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <Github /> View all projects on GitHub
                </a>
            </Reveal>

            <BlueprintDrawer project={openSlug ? findProject(openSlug) : null} onClose={close} />
        </Section>
    );
}
