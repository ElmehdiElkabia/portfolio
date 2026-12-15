import { ArrowUpRight, Copy, Download, Github, Linkedin, Mail, TerminalSquare } from "lucide-react";
import { toast } from "sonner";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { profile, pfe, lookingFor, CV_PATH } from "@/data/profile";
import { useCvAvailable } from "@/hooks/useCvAvailable";
import { openTerminal } from "@/components/terminal/terminal-events";

const ICON = { className: "h-5 w-5 text-muted-foreground", "aria-hidden": true };

const ROWS = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <Mail {...ICON} />, external: false },
    { label: "GitHub", value: "github.com/ElmehdiElkabia", href: profile.github, icon: <Github {...ICON} />, external: true },
    { label: "LinkedIn", value: "in/el-mehdi-elkabia", href: profile.linkedin, icon: <Linkedin {...ICON} />, external: true },
];

export default function Contact() {
    const cv = useCvAvailable();
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            toast("Email copied to clipboard");
        } catch {
            window.location.href = `mailto:${profile.email}`;
        }
    };

    return (
        <Section
            id="contact"
            index="04"
            kicker="Let's connect"
            title="Looking for a PFE intern who ships?"
            intro="I'm always interested in new opportunities and collaborations. Let's discuss how we can work together!"
        >
            <div className="grid grid-cols-12 gap-x-6 gap-y-12">
                <div className="col-span-12 lg:col-span-7">
                    {pfe.available && (
                        <Reveal className="surface rounded-xl p-6 md:p-8">
                            <p className="label flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" /> Status: open
                            </p>
                            <p className="mt-4 font-display text-2xl md:text-3xl font-semibold tracking-[-0.02em]">
                                Available for a PFE (end-of-studies) internship.
                            </p>
                            {(pfe.start || pfe.duration) && (
                                <dl className="mt-5 grid grid-cols-2 gap-4 max-w-sm">
                                    {pfe.start && (
                                        <div>
                                            <dt className="label">Start</dt>
                                            <dd className="mt-1">{pfe.start}</dd>
                                        </div>
                                    )}
                                    {pfe.duration && (
                                        <div>
                                            <dt className="label">Duration</dt>
                                            <dd className="mt-1">{pfe.duration}</dd>
                                        </div>
                                    )}
                                </dl>
                            )}
                            <div className="mt-6 flex flex-wrap gap-3">
                                <a href={`mailto:${profile.email}`} className="btn-signal">
                                    <Mail /> Email me
                                </a>
                                {cv && (
                                    <a href={CV_PATH} download className="btn-ghost">
                                        <Download /> Download CV
                                    </a>
                                )}
                            </div>
                        </Reveal>
                    )}

                    <ul className="mt-10 border-t border-border">
                        {ROWS.map(({ label, value, href, external, icon }, i) => (
                            <Reveal as="li" key={label} delay={i * 70} className="border-b border-border">
                                <div className="group flex items-center gap-4 py-5">
                                    {icon}
                                    <span className="label w-20">{label}</span>
                                    <a
                                        href={href}
                                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                        className="flex-1 min-w-0 truncate font-display text-lg md:text-2xl font-medium tracking-[-0.02em] link-underline"
                                    >
                                        {value}
                                    </a>
                                    {label === "Email" ? (
                                        <button type="button" onClick={copy} className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-accent" aria-label="Copy email address">
                                            <Copy className="h-4 w-4" />
                                        </button>
                                    ) : (
                                        <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 ease-back group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                                    )}
                                </div>
                            </Reveal>
                        ))}
                    </ul>
                    <p className="mt-6 label">Response time: usually within 24 hours</p>
                </div>

                <div className="col-span-12 lg:col-span-4 lg:col-start-9">
                    <Reveal as="h3" className="label">What I'm looking for</Reveal>
                    {[
                        ["Opportunities", lookingFor.opportunities],
                        ["Collaborations", lookingFor.collaborations],
                    ].map(([title, items], k) => (
                        <Reveal key={title} delay={80 + k * 80} className="mt-6">
                            <h4 className="font-display text-lg font-semibold">{title}</h4>
                            <ul className="mt-3 space-y-2 text-muted-foreground">
                                {items.map((it, i) => (
                                    <li key={it} className="flex gap-3">
                                        <span className={`mt-2.5 h-px w-3 shrink-0 ${k === 0 && i === 0 ? "bg-signal" : "bg-border"}`} aria-hidden="true" />
                                        <span className={k === 0 && i === 0 ? "text-foreground" : ""}>{it}</span>
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    ))}
                    <Reveal delay={260} className="mt-10">
                        <button type="button" onClick={openTerminal} className="btn-ghost">
                            <TerminalSquare /> Prefer a terminal?
                        </button>
                    </Reveal>
                </div>
            </div>
        </Section>
    );
}
