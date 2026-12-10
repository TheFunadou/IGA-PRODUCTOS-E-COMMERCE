import type { ElementType } from "react";
import clsx from "clsx";
import { useThemeStore } from "../../../../layouts/states/themeStore";

interface CertSectionHeadingProps {
    title: string;
    subtitle: string;
    icon: ElementType;
}

/** Encabezado de sección con subtítulo reforzado para la página de cumplimientos. */
const CertSectionHeading = ({ title, subtitle, icon: Icon }: CertSectionHeadingProps) => {
    const { theme } = useThemeStore();

    return (
        <header className="mb-4 sm:mb-5">
            <div className="flex items-center gap-3">
                <span
                    className="h-6 w-1 shrink-0 rounded-full bg-primary md:h-7"
                    aria-hidden="true"
                />
                <h2
                    className={clsx(
                        "text-2xl font-black leading-tight tracking-tight sm:text-3xl",
                        theme === "dark" ? "text-base-content" : "text-blue-950"
                    )}
                >
                    {title}
                </h2>
            </div>
            <p className="mt-2 ml-4 flex items-start gap-2 text-base font-medium leading-snug text-base-content/70 sm:text-lg">
                <Icon
                    className="mt-0.5 shrink-0 text-lg text-primary"
                    aria-hidden="true"
                />
                <span>{subtitle}</span>
            </p>
        </header>
    );
};

export default CertSectionHeading;
