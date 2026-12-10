import type { ReactNode } from "react";
import clsx from "clsx";

interface AboutSectionProps {
    id?: string;
    tinted?: boolean;
    children: ReactNode;
}

/** Sección compacta: el aire lo aportan las tarjetas, no el hueco entre bloques. */
const AboutSection = ({ id, tinted = false, children }: AboutSectionProps) => (
    <section
        id={id}
        className={clsx(
            "scroll-mt-36 py-8 sm:py-10 lg:scroll-mt-32",
            tinted && "border-y border-base-200/60 bg-base-200/25"
        )}
    >
        {children}
    </section>
);

export default AboutSection;
