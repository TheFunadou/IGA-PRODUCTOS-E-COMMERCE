import { useEffect, useRef } from "react";
import DOMPurify from "dompurify";

const sanitizeCss = (css: string) =>
    css
        .replace(/<\/?style/gi, "")
        .replace(/@import[^;]*;?/gi, "")
        .replace(/expression\s*\(/gi, "")
        .replace(/javascript\s*:/gi, "")
        .replace(/behavior\s*:/gi, "");

/**
 * HTML libre aislado en Shadow DOM: sus estilos no se filtran al resto de la
 * home y los estilos del sitio no lo rompen. La API ya sanitiza, pero se
 * vuelve a sanitizar en el cliente como defensa en profundidad.
 */
export const PromoHtml = ({
    html,
    css,
}: {
    html: string;
    css?: string;
}) => {
    const hostRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const host = hostRef.current;
        if (!host) return;

        const shadow = host.shadowRoot ?? host.attachShadow({ mode: "open" });
        const cleanHtml = DOMPurify.sanitize(html, {
            FORBID_TAGS: ["script", "iframe", "form", "button", "a", "input"],
            FORBID_ATTR: ["srcdoc"],
            ALLOW_DATA_ATTR: false,
        });
        const cleanCss = css ? sanitizeCss(css) : "";

        shadow.innerHTML = `
            <style>
                :host { display: block; }
                * { box-sizing: border-box; }
                ${cleanCss}
            </style>
            ${cleanHtml}
        `;
    }, [html, css]);

    return (
        <div
            ref={hostRef}
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden [&_*]:max-w-full"
        />
    );
};
