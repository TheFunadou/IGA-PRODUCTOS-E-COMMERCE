import { useEffect, useState } from "react";
import clsx from "clsx";
import { aboutFacts, aboutSections } from "../../data/about";

/** Ficha rápida + índice con scroll-spy para una página larga de contenido. */
const AboutIndex = () => {
    const [activeSection, setActiveSection] = useState<string>("principios");

    useEffect(() => {
        const elements = aboutSections
            .map((section) => document.getElementById(section.id))
            .filter((element): element is HTMLElement => element !== null);

        if (elements.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

                if (visible[0]) {
                    setActiveSection(visible[0].target.id);
                }
            },
            {
                rootMargin: "-30% 0px -55% 0px",
                threshold: [0, 0.25, 0.5, 1],
            }
        );

        elements.forEach((element) => observer.observe(element));
        return () => observer.disconnect();
    }, []);

    return (
        <div className="relative z-20 -mt-6 rounded-2xl border border-base-200 bg-base-100 px-4 py-4 shadow-lg sm:-mt-8 sm:px-5 sm:py-5">
            <div className="hidden grid-cols-2 gap-3 sm:grid sm:gap-4 lg:grid-cols-4">
                {aboutFacts.map(({ value, label, icon: Icon }) => (
                    <div
                        key={value}
                        className="flex flex-col gap-2 rounded-xl border border-base-200 bg-base-100 px-3.5 py-3 sm:flex-row sm:items-start sm:gap-3 sm:px-4 sm:py-3.5"
                    >
                        <span className="grid size-9 shrink-0 place-items-center rounded-full border border-dashed border-primary/40 bg-primary/10 text-primary">
                            <Icon className="text-base" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                            <p className="font-staatliches text-xl leading-none text-base-content sm:text-2xl">
                                {value}
                            </p>
                            <p className="mt-1 text-[11px] leading-snug text-base-content/55 sm:text-xs">
                                {label}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <nav
                aria-label="Secciones de la página"
                className="flex flex-wrap items-center gap-2 sm:mt-4 sm:border-t sm:border-base-200 sm:pt-4"
            >
                {aboutSections.map((section) => {
                    const selected = activeSection === section.id;

                    return (
                        <a
                            key={section.id}
                            href={`#${section.id}`}
                            onClick={() => setActiveSection(section.id)}
                            aria-current={selected ? "true" : undefined}
                            className={clsx(
                                "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-[13px]",
                                selected
                                    ? "border-primary/50 bg-primary/10 text-primary"
                                    : "border-base-200 text-base-content/60 hover:border-primary/40 hover:text-primary"
                            )}
                        >
                            {section.label}
                        </a>
                    );
                })}
                <span className="ml-auto hidden shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-base-content/40 sm:block">
                    Conoce IGA
                </span>
            </nav>
        </div>
    );
};

export default AboutIndex;
