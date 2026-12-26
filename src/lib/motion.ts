export function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const PETALS = ["oklch(84% 0.06 20)", "oklch(83% 0.06 300)", "oklch(84% 0.06 85)", "oklch(78% 0.05 20)"];
const LIGHTS = ["oklch(85% 0.16 95)", "oklch(92% 0.12 95)"];

/** Scatters petals (warm lights in dark mode) from a point in the viewport. */
export function scatterPetals(x: number, y: number, count = 18) {
    if (prefersReducedMotion()) return;
    const dark = document.documentElement.classList.contains("dark");
    const colors = dark ? LIGHTS : PETALS;

    for (let i = 0; i < count; i++) {
        const petal = document.createElement("span");
        petal.className = "petal";
        petal.setAttribute("aria-hidden", "true");
        petal.style.left = `${x}px`;
        petal.style.top = `${y}px`;
        petal.style.background = colors[i % colors.length];
        document.body.appendChild(petal);

        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3;
        const reach = 60 + Math.random() * 90;
        const dx = Math.cos(angle) * reach;
        const dy = Math.sin(angle) * reach;
        const spin = (Math.random() - 0.5) * 540;

        petal.animate(
            [
                { transform: "translate(-50%, -50%) scale(0.2)", opacity: 1, easing: "cubic-bezier(0.2, 0.8, 0.4, 1)" },
                { transform: `translate(${dx}px, ${dy}px) rotate(${spin / 2}deg) scale(1)`, opacity: 1, offset: 0.35, easing: "ease-in" },
                { transform: `translate(${dx * 1.5}px, ${dy + 170}px) rotate(${spin}deg) scale(0.8)`, opacity: 0 },
            ],
            { duration: 1500 + Math.random() * 700, fill: "forwards" }
        ).onfinish = () => petal.remove();
    }
}
