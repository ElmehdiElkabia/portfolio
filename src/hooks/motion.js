import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const RM_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeRM(cb) {
    const mq = window.matchMedia(RM_QUERY);
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
}

export function useReducedMotion() {
    return useSyncExternalStore(
        subscribeRM,
        () => window.matchMedia(RM_QUERY).matches,
        () => false
    );
}

// Fires once when the element enters the viewport (for reveals), or tracks visibility
// continuously when `once` is false (for pausing canvases offscreen).
export function useInView({ once = true, rootMargin = "0px 0px -10% 0px", threshold = 0 } = {}) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (!("IntersectionObserver" in window)) {
            setInView(true);
            return;
        }
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    if (once) io.disconnect();
                } else if (!once) {
                    setInView(false);
                }
            },
            { rootMargin, threshold }
        );
        io.observe(el);
        return () => io.disconnect();
    }, [once, rootMargin, threshold]);

    return [ref, inView];
}

// True while the tab is visible.
export function usePageVisible() {
    return useSyncExternalStore(
        (cb) => {
            document.addEventListener("visibilitychange", cb);
            return () => document.removeEventListener("visibilitychange", cb);
        },
        () => document.visibilityState === "visible",
        () => true
    );
}

export function useMediaQuery(query) {
    return useSyncExternalStore(
        (cb) => {
            const mq = window.matchMedia(query);
            mq.addEventListener("change", cb);
            return () => mq.removeEventListener("change", cb);
        },
        () => window.matchMedia(query).matches,
        () => false
    );
}
