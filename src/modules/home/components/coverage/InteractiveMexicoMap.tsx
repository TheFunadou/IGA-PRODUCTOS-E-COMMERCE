import { useEffect, useRef } from "react";
import clsx from "clsx";
import mexicoSvg from "../../../../assets/coverage/mexico.svg?raw";
import { getZoneColorVar, STATE_TO_ZONE } from "../../data/coverageZones";
import type { CoverageZone } from "../../types/coverageTypes";

export interface MexicoMapSelection {
    stateId: string;
    zone: CoverageZone;
}

interface InteractiveMexicoMapProps {
    onStateSelect?: (selection: MexicoMapSelection) => void;
    className?: string;
}

const SVG_VIEWBOX = "0 0 792.41846 497.54324";

/** El SVG original es un asset local y estático: solo se normaliza para poder
 *  inyectarlo y escalarlo de forma responsive (trae geoViewBox, pero no viewBox). */
const buildMapMarkup = (): string => {
    const cleaned = mexicoSvg
        .replace(/<\?xml[^>]*\?>/g, "")
        .replace(/<!--[\s\S]*?-->/g, "");

    return cleaned.replace(/<svg\b([^>]*)>/, (tag, attributes: string) =>
        /\bviewBox=/.test(attributes) ? tag : `<svg${attributes} viewBox="${SVG_VIEWBOX}">`
    );
};

const MAP_MARKUP = buildMapMarkup();

const InteractiveMexicoMap = ({ onStateSelect, className }: InteractiveMexicoMapProps) => {
    const hostRef = useRef<HTMLDivElement>(null);
    const selectedPathRef = useRef<SVGPathElement | null>(null);
    const onSelectRef = useRef(onStateSelect);

    useEffect(() => {
        onSelectRef.current = onStateSelect;
    }, [onStateSelect]);

    useEffect(() => {
        const host = hostRef.current;
        if (!host) return;

        host.innerHTML = MAP_MARKUP;
        const removeListeners: Array<() => void> = [];

        const selectPath = (path: SVGPathElement, zone: CoverageZone) => {
            if (selectedPathRef.current && selectedPathRef.current !== path) {
                selectedPathRef.current.removeAttribute("data-active");
                selectedPathRef.current.setAttribute("aria-pressed", "false");
            }

            path.setAttribute("data-active", "true");
            path.setAttribute("aria-pressed", "true");
            selectedPathRef.current = path;
            onSelectRef.current?.({ stateId: path.id, zone });
        };

        host.querySelectorAll<SVGPathElement>('path[id^="MX-"]').forEach((path) => {
            const zone = STATE_TO_ZONE.get(path.id);
            if (!zone) return;

            const stateName = zone.states.find((state) => state.id === path.id)?.name ?? path.id;

            path.classList.add("mx-state");
            path.dataset.zone = zone.zoneId;
            path.style.setProperty("--zone-fill", getZoneColorVar(zone));
            path.setAttribute("tabindex", "0");
            path.setAttribute("role", "button");
            path.setAttribute("aria-pressed", "false");
            path.setAttribute("aria-label", `${stateName}, ${zone.name}. Ver distribuidores`);

            const handleClick = () => selectPath(path, zone);
            const handleKeyDown = (event: KeyboardEvent) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    selectPath(path, zone);
                }
            };

            path.addEventListener("click", handleClick);
            path.addEventListener("keydown", handleKeyDown);
            removeListeners.push(() => {
                path.removeEventListener("click", handleClick);
                path.removeEventListener("keydown", handleKeyDown);
            });
        });

        return () => {
            removeListeners.forEach((remove) => remove());
            host.innerHTML = "";
            selectedPathRef.current = null;
        };
    }, []);

    return (
        <div
            ref={hostRef}
            className={clsx("mx-map relative w-full", className)}
            role="group"
            aria-label="Mapa interactivo de cobertura de Iga Productos en México"
        />
    );
};

export default InteractiveMexicoMap;
