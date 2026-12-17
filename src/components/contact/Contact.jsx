import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { profile, pfe, lookingFor, CV_PATH } from "@/data/profile";
import { useCvAvailable } from "@/hooks/useCvAvailable";

const ICON = { className: "h-5 w-5 text-muted-foreground", "aria-hidden": true };

const ROWS = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <Mail {...ICON} /> },
    { label: "GitHub", value: "github.com/ElmehdiElkabia", href: profile.github, icon: <Github {...ICON} />, external: true },
    { label: "LinkedIn", value: "in/el-mehdi-elkabia", href: profile.linkedin, icon: <Linkedin {...ICON} />, external: true },
];

function CopyEmail() {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!copied) return;
        const id = setTimeout(() => setCopied(false), 2000);
        return () => clearTimeout(id);
    }, [copied]);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
        } catch {
            window.location.href = `mailto:${profile.email}`;
        }
    };

    return (
        <button
            type="button"
            onClick={copy}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-accent"
            aria-label={copied ? "Email address copied" : "Copy email address"}
        >
            {copied ? <Check className="h-4 w-4 text-signal-ink" /> : <Copy className="h-4 w-4" />}
            <span className="sr-only" aria-live="polite">
                {copied ? "Copied" : ""}
            </span>
        </button>
    );
}

export default function Contact() {
    const cv = useCvAvailable();
    const pfeDetail = [pfe.start && `from ${pfe.start}`, pfe.duration].filter(Boolean).join(", ");

    return (
        <Section id="contact" index="04" kicker="Contact" title="Let's talk about a PFE internship." intro="Email is the quickest way to reach me.">
            <div className="grid grid-cols-12 gap-x-6 gap-y-12">
                <div className="col-span-12 lg:col-span-7">
                    <ul className="border-t border-border">
                        {ROWS.map(({ label, value, href, external, icon }, i) => (
                            <Reveal as="li" key={label} delay={i * 70} className="border-b border-border">
                                <div className="group flex items-center gap-4 py-5">
                                    {icon}
                                    <span className="label w-20 shrink-0">{label}</span>
                                    <a
                                        href={href}
                                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                        className="flex-1 min-w-0 truncate font-display text-lg md:text-2xl font-medium tracking-[-0.02em] link-underline"
                                    >
                                        {value}
                                    </a>
                                    {label === "Email" ? (
                                        <CopyEmail />
                                    ) : (
                                        <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 ease-back group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                                    )}
                                </div>
                            </Reveal>
                        ))}
                    </ul>
                    <Reveal delay={240} className="mt-8 flex flex-wrap gap-3">
                        <a href={`mailto:${profile.email}`} className="btn-signal">
                            <Mail /> Email me
                        </a>
                        {cv && (
                            <a href={CV_PATH} download className="btn-ghost">
                                <Download /> Download CV
                            </a>
                        )}
                    </Reveal>
                </div>

                <div className="col-span-12 lg:col-span-4 lg:col-start-9">
                    <Reveal as="h3" className="label">
                        Looking for
                    </Reveal>
                    <Reveal delay={80}>
                        <ul className="mt-4 space-y-2">
                            {lookingFor.map((it, i) => (
                                <li key={it} className="flex gap-3">
                                    <span className={`mt-2.5 h-px w-3 shrink-0 ${i === 0 ? "bg-signal" : "bg-border"}`} aria-hidden="true" />
                                    <span className={i === 0 ? "text-foreground" : "text-muted-foreground"}>
                                        {it}
                                        {i === 0 && pfeDetail && <span className="text-muted-foreground">, {pfeDetail}</span>}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </div>
        </Section>
    );
}
