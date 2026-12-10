import { useId } from "react";
import clsx from "clsx";
import { HiShieldCheck } from "react-icons/hi2";

interface ComplianceSealProps {
    className?: string;
    /** Sella el hero con rotación lenta; se detiene con prefers-reduced-motion. */
    animated?: boolean;
}

/**
 * Sello de cumplimiento normativo: anillos discontinuos, texto circular y
 * escudo al centro. Es la firma visual de la página de certificaciones.
 */
const ComplianceSeal = ({ className, animated = false }: ComplianceSealProps) => {
    const rawId = useId();
    const textPathId = `cert-seal-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

    return (
        <div className={clsx("cert-seal aspect-square", className)} aria-hidden="true">
            <span className="cert-seal__ring" />
            <span className="cert-seal__ring cert-seal__ring--inner" />
            <span
                className={clsx(
                    "cert-seal__spin",
                    animated && "cert-seal__spin--animated"
                )}
            >
                <svg viewBox="0 0 200 200" className="h-full w-full" focusable="false">
                    <defs>
                        <path
                            id={textPathId}
                            d="M 100,100 m -80,0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
                        />
                    </defs>
                    <text className="cert-seal__text">
                        <textPath href={`#${textPathId}`} startOffset="0%">
                            CUMPLIMIENTO NORMATIVO · IGA PRODUCTOS ·&nbsp;
                        </textPath>
                    </text>
                </svg>
            </span>
            <span className="cert-seal__core">
                <HiShieldCheck />
            </span>
        </div>
    );
};

export default ComplianceSeal;
