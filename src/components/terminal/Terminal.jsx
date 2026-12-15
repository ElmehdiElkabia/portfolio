import { useEffect, useRef, useState } from "react";
import { projects, featured, findProject } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { profile, pfe, CV_PATH } from "@/data/profile";

// CRT terminal overlay. Everything it prints is also on the page; it's a second way in.
const PS1 = "guest@elkabia:~$";

const short = (t) => t.split(" — ")[0];

function run(input, { setTheme, close, cvOk }) {
    const [cmd, ...args] = input.trim().split(/\s+/);
    const arg = args.join(" ").toLowerCase();
    switch ((cmd || "").toLowerCase()) {
        case "":
            return [];
        case "help":
            return [
                "available commands:",
                "  whoami          who is this",
                "  projects        list all projects",
                "  open <name>     open a case study or repository",
                "  skills          list the stack",
                "  contact         how to reach me",
                "  cv              download the CV",
                "  theme <dark|light>",
                "  clear           clear the screen",
                "  exit            close the terminal",
            ];
        case "whoami":
            return [`${profile.name} — ${profile.role}`, profile.tagline, pfe.available ? "status: available for a PFE internship" : ""];
        case "projects":
        case "ls":
            return projects.map((p) => `${p.tier === "featured" ? "*" : " "} ${p.slug.padEnd(16)} ${p.category}`).concat(["", "* = case study. try: open eventflow"]);
        case "open": {
            const p = findProject(arg) || projects.find((x) => x.title.toLowerCase().startsWith(arg));
            if (!arg || !p) return [`open: ${arg || "<name>"}: no such project. try: projects`];
            if (featured.includes(p)) {
                close();
                setTimeout(() => (window.location.hash = `#work/${p.slug}`), 60);
                return [`opening ${p.title}…`];
            }
            window.open(p.demo || p.github, "_blank", "noopener,noreferrer");
            return [`opening ${short(p.title)} in a new tab…`];
        }
        case "skills":
            return skillCategories.map((c) => `${c.id} ${c.title.padEnd(24)} ${c.skills.join(", ")}`);
        case "contact":
        case "email":
            return [`email     ${profile.email}`, `github    ${profile.github}`, `linkedin  ${profile.linkedin}`];
        case "cv":
            if (!cvOk) return ["cv: not published yet — email me and I'll send it."];
            window.open(CV_PATH, "_blank", "noopener");
            return ["downloading cv.pdf…"];
        case "theme":
            if (arg === "dark" || arg === "light") {
                setTheme(arg);
                return [`theme set to ${arg}`];
            }
            return ["usage: theme <dark|light>"];
        case "sudo":
            return arg === "hire-me" || arg === "hire me"
                ? ["[sudo] permission granted.", `→ ${profile.email}`, "PFE internship: open. Let's talk."]
                : ["sudo: nice try."];
        case "exit":
        case "quit":
            close();
            return [];
        default:
            return [`${cmd}: command not found. type 'help'`];
    }
}

export default function Terminal({ open, onClose, setTheme, cvOk }) {
    const dlg = useRef(null);
    const inputRef = useRef(null);
    const endRef = useRef(null);
    const [lines, setLines] = useState(() => [
        "ELKABIA-OS v1.0 — tty0",
        "type 'help' for commands, 'exit' or Esc to close.",
        "",
    ]);
    const [value, setValue] = useState("");
    const [hist, setHist] = useState([]);
    const [hIdx, setHIdx] = useState(-1);

    useEffect(() => {
        const d = dlg.current;
        if (open && !d.open) {
            d.showModal();
            setTimeout(() => inputRef.current?.focus(), 30);
        }
        if (!open && d.open) d.close();
    }, [open]);

    useEffect(() => {
        endRef.current?.scrollIntoView({ block: "end" });
    }, [lines]);

    const submit = (e) => {
        e.preventDefault();
        const input = value;
        setValue("");
        setHIdx(-1);
        if (input.trim()) setHist((h) => [input, ...h].slice(0, 50));
        if (input.trim().toLowerCase() === "clear") {
            setLines([]);
            return;
        }
        const out = run(input, { setTheme, close: onClose, cvOk });
        setLines((l) => [...l, `${PS1} ${input}`, ...out]);
    };

    const onKey = (e) => {
        if (e.key === "ArrowUp" && hist.length) {
            e.preventDefault();
            const i = Math.min(hist.length - 1, hIdx + 1);
            setHIdx(i);
            setValue(hist[i]);
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            const i = hIdx - 1;
            setHIdx(Math.max(-1, i));
            setValue(i >= 0 ? hist[i] : "");
        }
    };

    return (
        <dialog
            ref={dlg}
            onClose={onClose}
            aria-label="Terminal"
            className="term-dialog m-auto w-[min(920px,94vw)] h-[min(620px,82vh)] p-0 bg-transparent backdrop:bg-black/60 backdrop:backdrop-blur-[2px]"
            onClick={(e) => e.target === dlg.current && onClose()}
        >
            <div className="crt h-full rounded-2xl p-[3px]">
                <div className="crt-glass h-full rounded-[14px] flex flex-col font-crt text-[20px] leading-[1.2]" onClick={() => inputRef.current?.focus()}>
                    <div className="flex items-center justify-between px-5 py-2 border-b border-[#ffb000]/20 crt-text text-[16px] opacity-80">
                        <span>tty0 — {profile.name.toLowerCase()}</span>
                        <button type="button" onClick={onClose} className="px-2 hover:bg-[#ffb000] hover:text-[#1a0d00]" aria-label="Close terminal">
                            [x]
                        </button>
                    </div>
                    <div className="flex-1 overflow-y-auto px-5 py-4" role="log" aria-live="polite">
                        {lines.map((l, i) => (
                            <pre key={i} className="crt-text whitespace-pre-wrap font-crt">
                                {l || " "}
                            </pre>
                        ))}
                        <form onSubmit={submit} className="flex gap-2 crt-text">
                            <label htmlFor="term-in" className="shrink-0 opacity-75">
                                {PS1}
                            </label>
                            <input
                                id="term-in"
                                ref={inputRef}
                                value={value}
                                onChange={(e) => setValue(e.target.value)}
                                onKeyDown={onKey}
                                autoComplete="off"
                                autoCapitalize="off"
                                spellCheck="false"
                                className="flex-1 min-w-0 bg-transparent outline-none caret-[#ffb000] text-[#ffd27a]"
                            />
                        </form>
                        <div ref={endRef} />
                    </div>
                </div>
            </div>
        </dialog>
    );
}
