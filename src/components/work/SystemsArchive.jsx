import { useEffect, useState } from "react";
import { archive } from "@/data/projects";
import { useInView, useReducedMotion } from "@/hooks/motion";

// The C projects as output on an amber phosphor terminal. Rows are real buttons that expand.
const PROMPT = "elmehdi@1337:~/systems$ ";
const CMD = "ls -l --sort=time";

function useTyped(text, start, reduced, speed = 45) {
    const [n, setN] = useState(reduced ? text.length : 0);
    useEffect(() => {
        if (!start || reduced) return;
        let i = 0;
        const id = setInterval(() => {
            i++;
            setN(i);
            if (i >= text.length) clearInterval(id);
        }, speed);
        return () => clearInterval(id);
    }, [start, reduced, text, speed]);
    return reduced ? text.length : n;
}

export function SystemsArchive() {
    const reduced = useReducedMotion();
    const [ref, inView] = useInView({ rootMargin: "0px 0px -25% 0px" });
    const typed = useTyped(CMD, inView, reduced);
    const done = typed >= CMD.length;
    const [open, setOpen] = useState(null);

    return (
        <div ref={ref} className="crt relative rounded-2xl p-[3px]">
            <div className="crt-glass relative rounded-[14px] px-4 py-5 sm:px-8 sm:py-8 font-crt text-[19px] sm:text-[22px] leading-[1.15]">
                <p className="crt-text">
                    <span className="opacity-70">{PROMPT}</span>
                    {CMD.slice(0, typed)}
                    {!done && <span className="crt-cursor" aria-hidden="true" />}
                </p>

                <div className={done ? "mt-3" : "mt-3 invisible"}>
                    <p className="crt-text opacity-60">total {archive.length}</p>
                    <ul className="mt-1">
                        {archive.map((p, i) => {
                            const expanded = open === p.slug;
                            return (
                                <li key={p.slug} className="crt-row" style={{ "--i": i }}>
                                    <button
                                        type="button"
                                        aria-expanded={expanded}
                                        aria-controls={`arc-${p.slug}`}
                                        onClick={() => setOpen(expanded ? null : p.slug)}
                                        className="crt-text w-full text-left grid grid-cols-[auto_1fr] sm:grid-cols-[11ch_1fr_auto] gap-x-4 px-2 -mx-2 rounded-sm hover:bg-[#ffb000]/10 focus-visible:bg-[#ffb000]/15"
                                    >
                                        <span className="opacity-60">drwxr-xr-x</span>
                                        <span className="font-normal">
                                            <span className="crt-bold">{p.title}/</span>
                                            <span className="hidden md:inline opacity-60"> — {p.category}</span>
                                        </span>
                                        <span className="hidden sm:inline opacity-60">{expanded ? "[-]" : "[+]"}</span>
                                    </button>
                                    <div id={`arc-${p.slug}`} hidden={!expanded} className="crt-text pl-2 sm:pl-[calc(11ch+1rem)] pb-3 pt-1">
                                        <p className="opacity-90 max-w-[70ch]">{p.description}</p>
                                        <p className="mt-1 opacity-60">tags: {p.technologies.join(", ")}</p>
                                        <a
                                            href={p.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-1 inline-block underline underline-offset-4 hover:bg-[#ffb000] hover:text-[#1a0d00]"
                                            aria-label={`View ${p.title} source code on GitHub`}
                                        >
                                            [ open on github ]
                                        </a>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                    <p className="crt-text mt-3">
                        <span className="opacity-70">{PROMPT}</span>
                        <span className="crt-cursor" aria-hidden="true" />
                    </p>
                </div>
            </div>
        </div>
    );
}
