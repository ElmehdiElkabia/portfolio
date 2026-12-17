import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import { profile, pfe, CV_PATH } from "@/data/profile";
import { useCvAvailable } from "@/hooks/useCvAvailable";
import { useInView, useMediaQuery, usePageVisible, useReducedMotion } from "@/hooks/motion";
import { ChipPoster } from "./ChipPoster";
import { KineticName } from "./KineticName";
import { ErrorBoundary } from "@/components/ErrorBoundary";

const GlassChip = lazy(() => import("./GlassChip"));

function canWebGL2() {
    try {
        return !!document.createElement("canvas").getContext("webgl2");
    } catch {
        return false;
    }
}

function ChipStage() {
    const reduced = useReducedMotion();
    const wide = useMediaQuery("(min-width: 768px)");
    const visible = usePageVisible();
    const [ref, inView] = useInView({ once: false, rootMargin: "0px" });
    const [ready, setReady] = useState(false);
    const [failed, setFailed] = useState(false);
    const onError = useCallback(() => setFailed(true), []);

    // Load the 3D scene only after the page is idle, and only where it makes sense.
    useEffect(() => {
        if (reduced || !wide || !canWebGL2()) return;
        const idle = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 300));
        const cancel = window.cancelIdleCallback ?? clearTimeout;
        const id = idle(() => setReady(true), { timeout: 1500 });
        return () => cancel(id);
    }, [reduced, wide]);

    const live = ready && !failed;

    return (
        <figure
            ref={ref}
            className="relative aspect-square w-full overflow-hidden rounded-xl border border-border bg-[#05060a]"
        >
            <ChipPoster />
            {live && (
                <ErrorBoundary>
                    <Suspense fallback={null}>
                        <GlassChip onError={onError} active={inView && visible} />
                    </Suspense>
                </ErrorBoundary>
            )}
            {live && (
                <figcaption className="pointer-events-none absolute bottom-3 right-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                    Drag to orbit
                </figcaption>
            )}
        </figure>
    );
}

// Short, verifiable facts a recruiter scans first.
const FACTS = [
    ["Now", "1337 Coding School"],
    ["Diploma", "OFPPT full-stack, 2024"],
    ["Internship", "OCP Benguerir, 2024"],
];

export default function Hero() {
    const cv = useCvAvailable();
    const pfeDetail = [pfe.start, pfe.duration].filter(Boolean).join(" · ");

    return (
        <section id="top" aria-labelledby="hero-title" className="relative min-h-[100svh] pt-28 md:pt-32 pb-16 flex items-center">
            <div className="container grid grid-cols-12 gap-x-6 gap-y-14 items-center">
                <div className="col-span-12 lg:col-span-7">
                    {pfe.available && (
                        <p className="hero-in flex items-center gap-3 text-sm">
                            <span className="h-2 w-2 bg-signal" aria-hidden="true" />
                            <span>
                                Available for a <strong className="font-semibold">PFE internship</strong>
                                {pfeDetail && <span className="text-muted-foreground"> · {pfeDetail}</span>}
                            </span>
                        </p>
                    )}

                    <KineticName
                        id="hero-title"
                        first={profile.firstName}
                        last={profile.lastName}
                        className="mt-8 font-display font-semibold tracking-[-0.055em] leading-[0.86] text-[clamp(3.6rem,11.5vw,9.5rem)] select-none"
                    />

                    <p className="hero-in mt-8 font-display text-2xl md:text-3xl font-medium tracking-[-0.02em]" style={{ "--d": "320ms" }}>
                        {profile.role}
                    </p>
                    <p className="hero-in mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground" style={{ "--d": "400ms" }}>
                        {profile.tagline}
                    </p>

                    <div className="hero-in mt-10 flex flex-wrap gap-3" style={{ "--d": "480ms" }}>
                        <a href="#work" className="btn-signal">
                            See projects <ArrowDownRight />
                        </a>
                        {cv && (
                            <a href={CV_PATH} download className="btn-ghost">
                                <Download /> Download CV
                            </a>
                        )}
                        <a href={`mailto:${profile.email}`} className="btn-ghost">
                            <Mail /> Email me
                        </a>
                    </div>

                    <dl className="hero-in mt-14 grid max-w-xl grid-cols-1 sm:grid-cols-3 gap-y-4 gap-x-6 border-t border-border pt-6" style={{ "--d": "560ms" }}>
                        {FACTS.map(([k, v]) => (
                            <div key={k}>
                                <dt className="label">{k}</dt>
                                <dd className="mt-1.5 text-sm font-medium">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <div className="col-span-12 lg:col-span-5 hero-in" style={{ "--d": "250ms" }}>
                    <ChipStage />
                </div>
            </div>
        </section>
    );
}
