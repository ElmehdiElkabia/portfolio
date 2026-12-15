import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { journey } from "@/data/journey";
import { profile } from "@/data/profile";
import { FlowField } from "./FlowField";

export default function Journey() {
    return (
        <Section id="journey" index="03" kicker="About · education · experience" title="A path that bends around every milestone." intro={profile.about}>
            <div className="relative">
                <FlowField milestones={journey} className="relative h-[220px] md:h-[340px] -mx-5 md:mx-0 md:rounded-xl md:border md:border-border overflow-hidden" />
                {/* milestone pins (decorative; content is in the cards below) */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
                    {journey.map((m, i) => (
                        <div key={m.id} className="absolute -translate-x-1/2" style={{ left: `${m.at * 100}%`, top: i % 2 ? "56%" : "44%" }}>
                            <span className="block h-2 w-2 -translate-y-1/2 rounded-full bg-signal" />
                        </div>
                    ))}
                </div>
                <p className="label absolute left-3 top-3 hidden md:block" aria-hidden="true">
                    t →
                </p>
            </div>

            <ol className="mt-0 grid grid-cols-1 md:grid-cols-4 md:gap-6">
                {journey.map((m, i) => (
                    <li key={m.id} className="relative pt-8 md:pt-10">
                        {/* leader from the pin */}
                        <span aria-hidden="true" className="absolute left-1/2 top-0 hidden md:block h-10 w-px bg-border" />
                        <Reveal delay={i * 90} className="h-full border-t border-border pt-5 md:border md:rounded-xl md:p-5 md:bg-surface-1/60">
                            <p className="label flex flex-wrap justify-between gap-x-3 gap-y-1">
                                <span>{m.kind}</span>
                                {m.period && <span className="text-signal-ink tabular whitespace-nowrap">{m.period}</span>}
                            </p>
                            <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] leading-snug">{m.title}</h3>
                            <p className="mt-1 text-sm text-foreground/80">{m.org}</p>
                            {m.text && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.text}</p>}
                            {m.tags && (
                                <div className="mt-3 flex flex-wrap gap-1.5">
                                    {m.tags.map((t) => (
                                        <span key={t} className="chip">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </Reveal>
                    </li>
                ))}
            </ol>
        </Section>
    );
}
