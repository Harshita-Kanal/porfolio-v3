
"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";

// Dark is the default. Light is used only once a visitor has picked it with the toggle.
export function ThemeInitScript() {
    const code = `(function(){try{if(localStorage.getItem("theme")!=="light"){document.documentElement.classList.add("dark");}}catch(e){document.documentElement.classList.add("dark");}})();`;
    return <script dangerouslySetInnerHTML={{ __html: code }} />;
}

export function ThemeToggle() {
    const [dark, setDark] = useState(false);

    useEffect(() => {
        setDark(document.documentElement.classList.contains("dark"));
    }, []);

    const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
        const next = !dark;
        const root = document.documentElement;
        const apply = () => {
            flushSync(() => setDark(next));
            root.classList.toggle("dark", next);
            localStorage.setItem("theme", next ? "dark" : "light");
        };

        // Browsers without view transitions simply switch.
        if (!document.startViewTransition || prefersReducedMotion()) {
            apply();
            return;
        }

        // The new theme opens as a circle from the toggle itself.
        const box = e.currentTarget.getBoundingClientRect();
        const x = box.left + box.width / 2;
        const y = box.top + box.height / 2;
        const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
        document.startViewTransition(apply).ready.then(
            () =>
                root.animate(
                    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                    { duration: 650, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" }
                ),
            () => {} // transition skipped (e.g. hidden tab); the theme has still changed
        );
    };

    return (
        <button
            type="button"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={toggle}
            style={{
                background: "none",
                border: "none",
                padding: 6,
                color: "inherit",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
            }}
        >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
    );
}
