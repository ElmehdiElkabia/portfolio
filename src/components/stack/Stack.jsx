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
            kicker="Stack"
            title="Skills and tools"
            intro="Grouped by layer. Select a skill to light up the projects on this page that use it."
        >
            <Reveal>{wide ? <CircuitBoard /> : <CircuitList />}</Reveal>

            <Reveal className="mt-10 grid grid-cols-12 gap-x-6 gap-y-3 items-baseline">
                <p className="col-span-12 md:col-span-3 label">Currently learning</p>
                <p className="col-span-12 md:col-span-9 text-muted-foreground leading-relaxed">{currentlyLearning.text}</p>
            </Reveal>
        </Section>
    );
}
