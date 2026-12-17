import { useEffect, useRef } from "react";
import { VERT, FRAG } from "./chip-shader";

const ACCENT = [1.0, 0.416, 0.102]; // #FF6A1A

function compile(gl, type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        const log = gl.getShaderInfoLog(s);
        gl.deleteShader(s);
        throw new Error(log);
    }
    return s;
}

// Interactive glass chip. Pointer parallax + drag to orbit; the layers open as the hero
// scrolls away and snap shut on load. Renders only while visible.
export default function GlassChip({ onError, active = true }) {
    const canvasRef = useRef(null);
    const activeRef = useRef(active);
    const startRef = useRef(null);

    // Pause the render loop while the chip is offscreen or the tab is hidden.
    useEffect(() => {
        activeRef.current = active;
        if (active) startRef.current?.();
    }, [active]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "low-power" });
        if (!gl) {
            onError?.();
            return;
        }

        let prog;
        try {
            prog = gl.createProgram();
            gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
            gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
            gl.linkProgram(prog);
            if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
        } catch (e) {
            console.warn("GlassChip shader failed, using poster:", e);
            onError?.();
            return;
        }

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, "a_pos");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        gl.useProgram(prog);

        const U = {};
        for (const n of ["u_res", "u_time", "u_yaw", "u_pitch", "u_explode", "u_accent"]) U[n] = gl.getUniformLocation(prog, n);
        gl.uniform3fv(U.u_accent, ACCENT);

        // Resize with a DPR cap.
        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            const { width, height } = canvas.getBoundingClientRect();
            canvas.width = Math.max(1, Math.round(width * dpr));
            canvas.height = Math.max(1, Math.round(height * dpr));
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.uniform2f(U.u_res, canvas.width, canvas.height);
        };
        const ro = new ResizeObserver(resize);
        ro.observe(canvas);
        resize();

        // Interaction state.
        const state = { tx: 0, ty: 0, yaw: 0.6, pitch: -0.62, drag: 0, dragging: false, lastX: 0 };
        const onMove = (e) => {
            const r = canvas.getBoundingClientRect();
            const nx = ((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 2;
            const ny = ((e.clientY - (r.top + r.height / 2)) / window.innerHeight) * 2;
            state.tx = Math.max(-1, Math.min(1, nx)) * 0.14; // ≈ ±8°
            state.ty = Math.max(-1, Math.min(1, ny)) * 0.14;
            if (state.dragging) {
                state.drag += (e.clientX - state.lastX) * 0.008;
                state.lastX = e.clientX;
            }
        };
        const onDown = (e) => {
            state.dragging = true;
            state.lastX = e.clientX;
            canvas.setPointerCapture?.(e.pointerId);
        };
        const onUp = () => (state.dragging = false);
        window.addEventListener("pointermove", onMove, { passive: true });
        canvas.addEventListener("pointerdown", onDown);
        window.addEventListener("pointerup", onUp);
        window.addEventListener("pointercancel", onUp);

        const t0 = performance.now();
        let raf = 0;
        let last = t0;
        const frame = (now) => {
            if (!activeRef.current) {
                raf = 0;
                return;
            }
            raf = requestAnimationFrame(frame);
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            const t = (now - t0) / 1000;

            // Intro: exploded, then a short ease-in snap shut at ~1.1 s.
            const intro = Math.min(1, Math.max(0, (t - 0.3) / 0.9));
            const introOpen = 1 - intro * intro * intro;
            // Scroll: the layers open as the hero leaves the screen.
            const scroll = Math.min(1, window.scrollY / (window.innerHeight * 0.7));
            const scrollOpen = scroll * scroll * (3 - 2 * scroll);
            const explode = Math.max(introOpen, scrollOpen);

            const k = 1 - Math.exp(-dt * 4);
            const drift = Math.sin(t * 0.18) * 0.25;
            state.yaw += (0.6 + drift + state.drag + state.tx * 2.2 - state.yaw) * k;
            state.pitch += (-0.62 + state.ty - state.pitch) * k;

            gl.uniform1f(U.u_time, t);
            gl.uniform1f(U.u_yaw, state.yaw);
            gl.uniform1f(U.u_pitch, state.pitch);
            gl.uniform1f(U.u_explode, explode);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
        };
        startRef.current = () => {
            if (raf) return;
            last = performance.now();
            raf = requestAnimationFrame(frame);
        };
        startRef.current();

        return () => {
            startRef.current = null;
            cancelAnimationFrame(raf);
            ro.disconnect();
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
            window.removeEventListener("pointercancel", onUp);
            canvas.removeEventListener("pointerdown", onDown);
            gl.deleteBuffer(buf);
            gl.deleteProgram(prog);
        };
    }, [onError]);

    return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing touch-pan-y" />;
}
