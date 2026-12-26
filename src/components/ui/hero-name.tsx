"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const RADIUS = 130;

/**
 * The hero name. Letters settle in one after another on load, then lift and
 * tint as the cursor passes near them. Screen readers get the plain name.
 */
export function HeroName({ name, style }: { name: string; style?: React.CSSProperties }) {
    const ref = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el || prefersReducedMotion() || !window.matchMedia("(hover: hover)").matches) return;
        const letters = Array.from(el.querySelectorAll<HTMLElement>(".hero-letter"));
        let frame = 0;
        let x = 0;
        let y = 0;

        const apply = () => {
            frame = 0;
            // Measure everything first so writes don't force a reflow per letter.
            const box = el.getBoundingClientRect();
            const near = letters.map((letter) => {
                const cx = box.left + letter.offsetLeft + letter.offsetWidth / 2;
                const cy = box.top + letter.offsetTop + letter.offsetHeight / 2;
                return Math.max(0, 1 - Math.hypot(x - cx, y - cy) / RADIUS);
            });
            letters.forEach((letter, i) => letter.style.setProperty("--near", near[i].toFixed(3)));
        };
        const onMove = (e: PointerEvent) => {
            x = e.clientX;
            y = e.clientY;
            if (!frame) frame = requestAnimationFrame(apply);
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        return () => {
            window.removeEventListener("pointermove", onMove);
            cancelAnimationFrame(frame);
        };
    }, []);

    const words = name.split(" ");

    return (
        <h1 ref={ref} aria-label={name} style={{ position: "relative", ...style }}>
            {words.map((word, w) => {
                const offset = words.slice(0, w).join("").length;
                return (
                    <span key={w} aria-hidden="true">
                        {w > 0 && " "}
                        <span style={{ whiteSpace: "nowrap" }}>
                            {Array.from(word).map((char, i) => (
                                <span key={i} className="hero-letter" style={{ animationDelay: `${0.15 + (offset + i) * 0.055}s` }}>
                                    {char}
                                </span>
                            ))}
                        </span>
                    </span>
                );
            })}
        </h1>
    );
}
