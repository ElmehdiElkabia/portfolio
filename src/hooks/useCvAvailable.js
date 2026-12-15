import { useEffect, useState } from "react";
import { CV_PATH } from "@/data/profile";

// The CV button is shown only when /cv.pdf really exists. A HEAD request alone is not
// enough: static hosts with an SPA fallback answer 200 with index.html, so check the type.
let cached = null;

function check() {
    if (!cached) {
        cached = fetch(CV_PATH, { method: "HEAD" })
            .then((r) => r.ok && (r.headers.get("content-type") || "").includes("pdf"))
            .catch(() => false);
    }
    return cached;
}

export function useCvAvailable() {
    const [ok, setOk] = useState(false);
    useEffect(() => {
        let alive = true;
        check().then((v) => alive && setOk(v));
        return () => {
            alive = false;
        };
    }, []);
    return ok;
}
