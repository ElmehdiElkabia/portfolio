import { Reveal, Rule } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

// Swiss section opener: a giant numeral beside a tiny mono kicker, then a flush-left title.
export function Section({ id, index, kicker, title, intro, className, children, labelledBy }) {
    const headingId = labelledBy ?? `${id}-title`;
    return (
        <section id={id} aria-labelledby={headingId} className={cn("relative py-24 md:py-36", className)}>
            <div className="container">
                <header className="grid grid-cols-12 gap-x-6 gap-y-6 mb-14 md:mb-20">
                    <div className="col-span-12 md:col-span-3 flex md:block items-end gap-4">
                        <Reveal
                            as="div"
                            aria-hidden="true"
                            className="font-display font-semibold leading-[0.8] tracking-[-0.06em] text-[5.5rem] md:text-[9rem] text-foreground/10 select-none"
                        >
                            {index}
                        </Reveal>
                        <p className="label md:mt-4">{kicker}</p>
                    </div>
                    <div className="col-span-12 md:col-span-9 md:pt-3">
                        <Reveal
                            as="h2"
                            id={headingId}
                            delay={80}
                            className="font-display font-semibold tracking-[-0.035em] text-4xl md:text-6xl leading-[1.02] text-balance"
                        >
                            {title}
                        </Reveal>
                        {intro && (
                            <Reveal as="p" delay={160} className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
                                {intro}
                            </Reveal>
                        )}
                        <Rule className="mt-10" delay={200} />
                    </div>
                </header>
                {children}
            </div>
        </section>
    );
}
