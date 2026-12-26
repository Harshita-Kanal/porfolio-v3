"use client";

import { useEffect, useId, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const WIDTH = 40;
const NODE_GAP = 74;
const colors = ["oklch(84% 0.06 20)", "oklch(83% 0.06 300)", "oklch(84% 0.06 85)"];

const vineX = (y: number) => WIDTH / 2 + Math.sin(y / 46) * 4;

function vinePath(height: number) {
    let d = `M${vineX(0).toFixed(1)} 0`;
    for (let y = 8; y <= height; y += 8) d += ` L${vineX(y).toFixed(1)} ${y}`;
    return d;
}

/**
 * Wraps a list of numbered chapters and grows a vine down the gutter between
 * numeral and text as the reader scrolls. Leaves open once the vine reaches
 * them; in dark mode they are fairy lights instead.
 */
export function ChapterVine({ children }: { children: React.ReactNode }) {
    const wrapRef = useRef<HTMLDivElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);
    const clipRef = useRef<SVGRectElement>(null);
    const tipRef = useRef<SVGCircleElement>(null);
    const [height, setHeight] = useState(0);
    const clipId = useId();

    useEffect(() => {
        const el = wrapRef.current;
        if (!el) return;
        const observer = new ResizeObserver(() => setHeight(Math.round(el.offsetHeight)));
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const wrap = wrapRef.current;
        const svg = svgRef.current;
        const clip = clipRef.current;
        const tip = tipRef.current;
        if (!height || !wrap || !svg || !clip || !tip) return;
        const nodes = Array.from(svg.querySelectorAll<SVGGElement>("[data-y]"));

        const draw = (grown: number) => {
            clip.setAttribute("height", grown.toFixed(1));
            tip.setAttribute("cx", vineX(grown).toFixed(1));
            tip.setAttribute("cy", grown.toFixed(1));
            nodes.forEach((node) => node.toggleAttribute("data-open", Number(node.dataset.y) <= grown));
        };

        if (prefersReducedMotion()) {
            draw(height);
            return;
        }

        let current = Number(clip.getAttribute("height")) || 0;
        let frame = 0;
        const target = () => Math.min(height, Math.max(0, window.innerHeight * 0.72 - wrap.getBoundingClientRect().top));
        const step = () => {
            const goal = target();
            current += (goal - current) * 0.12;
            const settled = Math.abs(goal - current) < 0.5;
            if (settled) current = goal;
            draw(current);
            frame = settled ? 0 : requestAnimationFrame(step);
        };
        const wake = () => {
            if (!frame) frame = requestAnimationFrame(step);
        };

        wake();
        window.addEventListener("scroll", wake, { passive: true });
        window.addEventListener("resize", wake);
        return () => {
            window.removeEventListener("scroll", wake);
            window.removeEventListener("resize", wake);
            cancelAnimationFrame(frame);
        };
    }, [height]);

    const nodeCount = Math.max(0, Math.floor((height - 20) / NODE_GAP));

    return (
        <div ref={wrapRef} style={{ position: "relative" }}>
            {height > 0 && (
                <svg ref={svgRef} className="chapter-vine" width={WIDTH} height={height} viewBox={`0 0 ${WIDTH} ${height}`} fill="none" aria-hidden="true">
                    <defs>
                        <clipPath id={clipId}>
                            <rect ref={clipRef} x="0" y="0" width={WIDTH} height="0" />
                        </clipPath>
                    </defs>
                    <path className="twig-branch" clipPath={`url(#${clipId})`} d={vinePath(height)} stroke="oklch(68% 0.055 45)" strokeWidth="1.5" />
                    {Array.from({ length: nodeCount }, (_, i) => {
                        const y = 40 + i * NODE_GAP;
                        const left = i % 2 === 0;
                        const color = colors[i % colors.length];
                        return (
                            <g key={i} data-y={y} transform={`translate(${vineX(y).toFixed(1)} ${y}) rotate(${left ? 128 : 52})`}>
                                <g className="vine-node">
                                    <path className="vine-leaf" d="M0,0 Q7,-5 14,0 Q7,5 0,0 Z" fill={color} />
                                    <circle className="vine-light twig-light" cx="5" cy="0" r="3" />
                                </g>
                            </g>
                        );
                    })}
                    <circle ref={tipRef} className="twig-light" cx={vineX(0)} cy="0" r="3.6" fill="oklch(78% 0.07 20)" />
                </svg>
            )}
            {children}
        </div>
    );
}
