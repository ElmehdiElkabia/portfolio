import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { currentlyLearning } from "@/data/skills";
import { useMediaQuery } from "@/hooks/motion";
import { CircuitBoard, CircuitList } from "./CircuitBoard";

export default function Stack() {
    const wide = useMediaQuery("(min-width: 900px)");
    return (
        <Section
            id="stack"
            index="02"
            kicker="Skills & technologies"
            title="One board, every layer of the stack."
            intro="A practical toolkit built through full-stack development, systems programming, networking, DevOps, and software engineering projects. Select a skill to send current to the projects that use it."
        >
            <Reveal>{wide ? <CircuitBoard /> : <CircuitList />}</Reveal>

            {/* Currently learning: a footprint not yet populated. */}
            <Reveal className="mt-10 grid grid-cols-12 gap-6">
                <div className="col-span-12 md:col-span-3 label pt-1">U7 — DNP · currently learning</div>
                <div className="col-span-12 md:col-span-9 rounded-xl border border-dashed border-foreground/30 p-6">
                    <p className="text-muted-foreground leading-relaxed">{currentlyLearning.text}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                        {currentlyLearning.topics.map((t) => (
                            <span key={t} className="chip border-dashed">
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            </Reveal>
        </Section>
    );
}
