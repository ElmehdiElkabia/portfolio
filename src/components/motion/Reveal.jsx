import { useInView } from "@/hooks/motion";
import { cn } from "@/lib/utils";

// Swiss clip-reveal: the content rises out of a clip rect when it enters the viewport.
export function Reveal({ as = "div", delay = 0, className, children, ...rest }) {
    const Tag = as;
    const [ref, inView] = useInView();
    return (
        <Tag ref={ref} className={cn("reveal", inView && "is-in", className)} style={{ "--d": `${delay}ms` }} {...rest}>
            {children}
        </Tag>
    );
}

// A rule drawn along its length.
export function Rule({ delay = 0, className }) {
    const [ref, inView] = useInView();
    return (
        <div
            ref={ref}
            aria-hidden="true"
            className={cn("h-px bg-border rule-draw", inView && "is-in", className)}
            style={{ "--d": `${delay}ms` }}
        />
    );
}
