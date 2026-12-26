"use client";

import Link from "next/link";
import { prefersReducedMotion } from "@/lib/motion";

/** A card link that leans toward the cursor, with a soft glow under it. */
export function TiltLink({ href, style, children }: { href: string; style?: React.CSSProperties; children: React.ReactNode }) {
    const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
        if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
        const el = e.currentTarget;
        const box = el.getBoundingClientRect();
        const x = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width));
        const y = Math.min(1, Math.max(0, (e.clientY - box.top) / box.height));
        el.style.setProperty("--tilt-x", `${((0.5 - y) * 10).toFixed(2)}deg`);
        el.style.setProperty("--tilt-y", `${((x - 0.5) * 12).toFixed(2)}deg`);
        el.style.setProperty("--glow-x", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--glow-y", `${(y * 100).toFixed(1)}%`);
    };
    const onLeave = (e: React.PointerEvent<HTMLAnchorElement>) => {
        e.currentTarget.style.removeProperty("--tilt-x");
        e.currentTarget.style.removeProperty("--tilt-y");
    };

    return (
        <Link href={href} className="card-link tilt-card" style={style} onPointerMove={onMove} onPointerLeave={onLeave}>
            {children}
        </Link>
    );
}
