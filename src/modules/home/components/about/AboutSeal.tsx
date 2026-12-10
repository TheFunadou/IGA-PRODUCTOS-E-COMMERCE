import { useId } from "react";
import clsx from "clsx";

interface AboutSealProps {
    className?: string;
}

/**
 * Sello de trayectoria: anillos discontinuos, texto circular y el año de
 * fundación al centro. Continúa la familia visual del sello de certificaciones.
 */
const AboutSeal = ({ className }: AboutSealProps) => {
    const rawId = useId();
    const textPathId = `about-seal-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

    return (
        <div className={clsx("about-seal aspect-square", className)} aria-hidden="true">
            <span className="about-seal__ring" />
            <span className="about-seal__ring about-seal__ring--inner" />
            <span className="about-seal__spin about-seal__spin--animated">
                <svg viewBox="0 0 200 200" className="h-full w-full" focusable="false">
                    <defs>
                        <path
                            id={textPathId}
                            d="M 100,100 m -80,0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
                        />
                    </defs>
                    <text className="about-seal__text">
                        <textPath href={`#${textPathId}`} startOffset="0%">
                            FABRICAMOS TU SEGURIDAD · DESDE 1999 · IGA PRODUCTOS ·&nbsp;
                        </textPath>
                    </text>
                </svg>
            </span>
            <span className="about-seal__core">
                <span className="about-seal__since">Desde</span>
                <span className="about-seal__year">1999</span>
                <span className="about-seal__place">Coatzacoalcos, Ver.</span>
            </span>
            <span className="about-seal__badge">ISO 9001:2015</span>
        </div>
    );
};

export default AboutSeal;
