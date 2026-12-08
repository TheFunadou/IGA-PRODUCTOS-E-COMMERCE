import { useCallback, useEffect, useState } from "react";
import clsx from "clsx";
import InteractiveMexicoMap, { type MexicoMapSelection } from "./InteractiveMexicoMap";
import ZonePopover, { type PopoverCloseReason } from "./ZonePopover";

interface CoverageMapExplorerProps {
    className?: string;
    activeZoneId?: string | null;
    onActiveZoneChange?: (zoneId: string | null) => void;
}

/** Compone el SVG con la ficha flotante. La selección puede venir del mapa o,
 *  de forma controlada, de la leyenda de zonas. */
const CoverageMapExplorer = ({
    className,
    activeZoneId,
    onActiveZoneChange,
}: CoverageMapExplorerProps) => {
    const [frame, setFrame] = useState<HTMLDivElement | null>(null);
    const [selection, setSelection] = useState<MexicoMapSelection | null>(null);

    const closeSelection = useCallback(
        (stateId: string | null, restoreFocus: boolean) => {
            setSelection(null);
            onActiveZoneChange?.(null);

            if (restoreFocus && stateId) {
                const path = frame?.querySelector<SVGPathElement>(`path.mx-state[id="${stateId}"]`);
                requestAnimationFrame(() => path?.focus({ preventScroll: true }));
            }
        },
        [frame, onActiveZoneChange]
    );

    const handleStateSelect = useCallback(
        (next: MexicoMapSelection) => {
            setSelection(next);
            onActiveZoneChange?.(next.zone.zoneId);
        },
        [onActiveZoneChange]
    );

    // Solo el cierre por teclado devuelve el foco al path: con mouse eso dejaría
    // visible el anillo de foco del SVG justo al cerrar la ficha.
    const handleClose = useCallback(
        (stateId: string, reason: PopoverCloseReason) => closeSelection(stateId, reason === "escape"),
        [closeSelection]
    );

    const handleStateChange = useCallback(
        (nextStateId: string) => {
            const path = frame?.querySelector<SVGPathElement>(`path.mx-state[id="${nextStateId}"]`);
            path?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        },
        [frame]
    );

    useEffect(() => {
        if (activeZoneId === undefined) return;

        if (activeZoneId === null) {
            if (selection) closeSelection(selection.stateId, false);
            return;
        }

        if (selection?.zone.zoneId === activeZoneId) return;

        // Reutiliza el handler del mapa para no duplicar el marcado del path.
        const path = frame?.querySelector<SVGPathElement>(
            `path.mx-state[data-zone="${activeZoneId}"]`
        );
        path?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    }, [activeZoneId, closeSelection, frame, selection]);

    useEffect(() => {
        if (selection) return;

        frame?.querySelectorAll<SVGPathElement>('path.mx-state[data-active="true"]').forEach((path) => {
            path.removeAttribute("data-active");
            path.setAttribute("aria-pressed", "false");
        });
    }, [frame, selection]);

    return (
        <div ref={setFrame} className={clsx("mx-coverage relative", className)}>
            <InteractiveMexicoMap onStateSelect={handleStateSelect} />
            {selection && (
                <ZonePopover
                    zone={selection.zone}
                    stateId={selection.stateId}
                    container={frame}
                    onStateChange={handleStateChange}
                    onClose={handleClose}
                />
            )}
        </div>
    );
};

export default CoverageMapExplorer;
