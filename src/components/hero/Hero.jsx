import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import { profile, pfe, CV_PATH } from "@/data/profile";
import { stats } from "@/data/projects";
import { useCvAvailable } from "@/hooks/useCvAvailable";
import { useInView, useMediaQuery, usePageVisible, useReducedMotion } from "@/hooks/motion";
import { Scramble } from "@/components/motion/Scramble";
import { ChipPoster } from "./ChipPoster";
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
            className="relative aspect-square w-full overflow-hidden rounded-xl border border-border bg-[#05060a] shadow-[0_40px_80px_-40px_rgba(0,0,0,.6)]"
        >
            <ChipPoster />
            {live && (
                <ErrorBoundary>
                    <Suspense fallback={null}>
                        <GlassChip onError={onError} active={inView && visible} />
                    </Suspense>
                </ErrorBoundary>
            )}
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                <span>Fig. 00 — signal chip</span>
                <span aria-hidden="true">{live ? "drag to orbit" : "static render"}</span>
            </figcaption>
        </figure>
    );
}

export default function Hero() {
    const cv = useCvAvailable();
    const years = new Date().getFullYear() - profile.codingSince;
    const pfeDetail = [pfe.start, pfe.duration].filter(Boolean).join(" · ");

    return (
        <section id="top" aria-labelledby="hero-title" className="relative min-h-[100svh] pt-28 md:pt-32 pb-16 flex items-center">
            <div className="container grid grid-cols-12 gap-x-6 gap-y-14 items-center">
                <div className="col-span-12 lg:col-span-7">
                    {pfe.available && (
                        <p className="hero-in inline-flex items-center gap-3 rounded-full border border-border bg-surface-1/70 py-1.5 pl-2 pr-4 text-sm backdrop-blur">
                            <span className="relative flex h-5 items-center gap-2 rounded-full bg-signal px-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-signal-foreground">
                                <span className="h-1.5 w-1.5 rounded-full bg-signal-foreground" aria-hidden="true" />
                                Open
                            </span>
                            <span>
                                Available for a <strong className="font-semibold">PFE internship</strong>
                                {pfeDetail && <span className="text-muted-foreground"> · {pfeDetail}</span>}
                            </span>
                        </p>
                    )}

                    <h1 id="hero-title" className="mt-8 font-display font-semibold tracking-[-0.055em] leading-[0.86] text-[clamp(3.6rem,11.5vw,9.5rem)]">
                        <span className="hero-line block overflow-hidden">
                            <span className="block" style={{ "--d": "80ms" }}>
                                {profile.firstName}
                            </span>
                        </span>
                        <span className="hero-line block overflow-hidden">
                            <span className="block" style={{ "--d": "180ms" }}>
                                {profile.lastName}
                                <span className="text-signal">.</span>
                            </span>
                        </span>
                    </h1>

                    <p className="hero-in mt-8 font-display text-2xl md:text-3xl font-medium tracking-[-0.02em]" style={{ "--d": "320ms" }}>
                        {profile.role}
                    </p>
                    <p className="hero-in mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground" style={{ "--d": "400ms" }}>
                        {profile.tagline}
                    </p>

                    <div className="hero-in mt-10 flex flex-wrap gap-3" style={{ "--d": "480ms" }}>
                        <a href="#work" className="btn-signal">
                            View my work <ArrowDownRight />
                        </a>
                        {cv && (
                            <a href={CV_PATH} download className="btn-ghost">
                                <Download /> Download CV
                            </a>
                        )}
                        <a href="#contact" className="btn-ghost">
                            <Mail /> Get in touch
                        </a>
                    </div>

                    <dl className="hero-in mt-14 grid max-w-lg grid-cols-3 border-t border-border pt-6" style={{ "--d": "560ms" }}>
                        {[
                            [stats.projects, "projects"],
                            [stats.liveDemos, "live demos"],
                            [`${years}+`, "years coding"],
                        ].map(([v, l]) => (
                            <div key={l} className="flex flex-col">
                                <dt className="label order-2 mt-1">{l}</dt>
                                <dd className="font-display text-4xl md:text-5xl font-semibold tracking-[-0.04em] order-1">
                                    <Scramble value={v} />
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <div className="col-span-12 lg:col-span-5 hero-in" style={{ "--d": "250ms" }}>
                    <ChipStage />
                    <p className="mt-4 label flex justify-between">
                        <span>{profile.school}</span>
                        <span>C · C++ · Web · DevOps</span>
                    </p>
                </div>
            </div>
        </section>
    );
}
