import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import { ExternalLink, Mail, MapPin, X } from "lucide-react";
import { getZoneColorVar } from "../../data/coverageZones";
import { getDistributorLogo } from "../../data/distributorLogos";
import type { CoverageZone, Distributor } from "../../types/coverageTypes";

export type PopoverCloseReason = "escape" | "button" | "outside";

const CONTACT_EMAIL = "atencionacliente@igaproductos.com";
const SHEET_BREAKPOINT = 640;
const POPOVER_GAP = 14;
const EDGE_PADDING = 8;
const ARROW_TOLERANCE = 28;

const PRESENCE_ORDER: Distributor["presence"][] = ["branch", "commercial", "coverage"];

const PRESENCE_LABELS: Record<Distributor["presence"], string> = {
    branch: "Sucursal",
    commercial: "Oficina comercial",
    coverage: "Cobertura",
};

type DistributorScope = "state" | "zone";

interface DistributorGroup {
    name: string;
    entries: Distributor[];
}

interface ZonePopoverProps {
    zone: CoverageZone;
    stateId: string;
    container: HTMLDivElement | null;
    onStateChange: (stateId: string) => void;
    onClose: (stateId: string, reason: PopoverCloseReason) => void;
}

interface PopoverPosition {
    top: number;
    left: number;
}

interface PopoverArrow {
    side: "left" | "right";
    offset: number;
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const findAnchor = (container: HTMLDivElement, stateId: string): SVGPathElement | null =>
    Array.from(container.querySelectorAll<SVGPathElement>("path.mx-state")).find(
        (path) => path.id === stateId
    ) ?? null;

const initialsFrom = (name: string): string =>
    name
        .replace(/^EJEMPLO\s*[-–—]\s*/i, "")
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0]?.toUpperCase() ?? "")
        .join("");

const joinList = (items: string[]): string => {
    if (items.length === 0) return "";
    if (items.length === 1) return items[0];
    return `${items.slice(0, -1).join(", ")} y ${items[items.length - 1]}`;
};

const groupDistributors = (entries: Distributor[]): DistributorGroup[] => {
    const groups = new Map<string, Distributor[]>();

    for (const entry of entries) {
        const current = groups.get(entry.distributorName) ?? [];
        current.push(entry);
        groups.set(entry.distributorName, current);
    }

    return Array.from(groups, ([name, groupEntries]) => ({
        name,
        entries: groupEntries,
    }));
};

const groupPresence = (entries: Distributor[]): Distributor["presence"][] => {
    const present = new Set(entries.map((entry) => entry.presence));
    return PRESENCE_ORDER.filter((presence) => present.has(presence));
};

const sumLocations = (entries: Distributor[], presence: Distributor["presence"]): number =>
    entries
        .filter((entry) => entry.presence === presence)
        .reduce((total, entry) => total + (entry.branchCount ?? entry.cities.length), 0);

const describeStateEntry = (entry: Distributor): string => {
    if (entry.presence === "coverage" && entry.cities.length === 0) {
        if (entry.coverageAreas?.length) {
            const count = entry.coverageAreas.length;
            return `Cobertura en ${count} ${count === 1 ? "municipio" : "municipios"}`;
        }
        return entry.coverageNote ?? "Cobertura declarada, sin sucursal confirmada";
    }

    const branches = entry.branchCount ?? entry.cities.length;

    if (branches === 1 && entry.cities.length === 1) return entry.cities[0];

    return `${branches} ${branches === 1 ? "sucursal" : "sucursales"} · ${joinList(entry.cities)}`;
};

const describeZoneGroup = (entries: Distributor[]): string => {
    const branches = sumLocations(entries, "branch");
    const commercial = sumLocations(entries, "commercial");
    const physicalStates = new Set(
        entries
            .filter((entry) => entry.presence !== "coverage")
            .map((entry) => entry.state)
    );
    const coverageStates = new Set(
        entries
            .filter((entry) => entry.presence === "coverage" || entry.coverageAreas?.length)
            .map((entry) => entry.state)
    );
    const coverageOnlyStates = Array.from(coverageStates).filter(
        (state) => !physicalStates.has(state)
    );

    if (branches === 0 && commercial === 0) {
        return `Cobertura en ${joinList(Array.from(coverageStates))}`;
    }

    const parts: string[] = [];
    if (branches > 0) {
        parts.push(`${branches} ${branches === 1 ? "sucursal" : "sucursales"}`);
    }
    if (commercial > 0) {
        parts.push(`${commercial} ${commercial === 1 ? "oficina comercial" : "oficinas comerciales"}`);
    }

    const stateLabel = `${physicalStates.size} ${
        physicalStates.size === 1 ? "estado" : "estados"
    }`;
    let coverageLabel = "";
    if (coverageOnlyStates.length > 0) {
        coverageLabel = ` · cobertura declarada en ${joinList(coverageOnlyStates)}`;
    } else if (coverageStates.size > 0) {
        coverageLabel = " · incluye cobertura municipal";
    }

    return `${parts.join(" y ")} en ${stateLabel}${coverageLabel}`;
};

interface DistributorAvatarProps {
    distributor: Distributor;
    color: string;
}

const DistributorAvatar = ({ distributor, color }: DistributorAvatarProps) => {
    const [logoFailed, setLogoFailed] = useState(false);
    const logo =
        distributor.distributorLogo?.trim() ||
        getDistributorLogo(distributor.distributorName);
    const hasLogo = Boolean(logo) && !logoFailed;

    return (
        <span className="mx-popover__avatar" style={{ borderColor: color }} aria-hidden="true">
            {hasLogo ? (
                <img
                    src={logo}
                    alt=""
                    loading="lazy"
                    onError={() => setLogoFailed(true)}
                />
            ) : (
                distributor.distributorInitials || initialsFrom(distributor.distributorName)
            )}
        </span>
    );
};

const ZonePopover = ({
    zone,
    stateId,
    container,
    onStateChange,
    onClose,
}: ZonePopoverProps) => {
    const panelRef = useRef<HTMLDivElement>(null);
    const [sheet, setSheet] = useState(false);
    const [position, setPosition] = useState<PopoverPosition | null>(null);
    const [arrow, setArrow] = useState<PopoverArrow | null>(null);
    const [scope, setScope] = useState<DistributorScope>("state");

    useLayoutEffect(() => {
        if (!container) return;

        const media = window.matchMedia(`(max-width: ${SHEET_BREAKPOINT - 1}px)`);
        const update = () => setSheet(media.matches || container.clientWidth < SHEET_BREAKPOINT);

        update();
        media.addEventListener("change", update);
        const observer = new ResizeObserver(update);
        observer.observe(container);
        window.addEventListener("resize", update);

        return () => {
            media.removeEventListener("change", update);
            observer.disconnect();
            window.removeEventListener("resize", update);
        };
    }, [container]);

    useLayoutEffect(() => {
        if (sheet || !container) {
            setPosition(null);
            setArrow(null);
            return;
        }

        const update = () => {
            const panel = panelRef.current;
            const anchor = findAnchor(container, stateId);
            if (!panel || !anchor) return;

            const host = container.getBoundingClientRect();
            const target = anchor.getBoundingClientRect();
            const box = panel.getBoundingClientRect();

            const hostCenterX = host.left + host.width / 2;
            const hostCenterY = host.top + host.height / 2;
            const targetCenterX = target.left + target.width / 2;
            const targetCenterY = target.top + target.height / 2;

            const toRight = targetCenterX <= hostCenterX;
            const toBottom = targetCenterY <= hostCenterY;

            const idealLeft = toRight
                ? target.right + POPOVER_GAP
                : target.left - POPOVER_GAP - box.width;
            const idealTop = toBottom
                ? target.bottom + POPOVER_GAP
                : target.top - POPOVER_GAP - box.height;

            const minLeft = host.left + EDGE_PADDING;
            const maxLeft = Math.max(minLeft, host.right - EDGE_PADDING - box.width);
            const minTop = host.top + EDGE_PADDING;
            const maxTop = Math.max(minTop, host.bottom - EDGE_PADDING - box.height);

            const left = clamp(idealLeft, minLeft, maxLeft);
            const top = clamp(idealTop, minTop, maxTop);

            setPosition({ left: left - host.left, top: top - host.top });
            setArrow(
                Math.abs(left - idealLeft) <= ARROW_TOLERANCE
                    ? {
                          side: toRight ? "left" : "right",
                          offset: clamp(targetCenterY - top, 20, Math.max(20, box.height - 20)),
                      }
                    : null
            );
        };

        update();
        const observer = new ResizeObserver(update);
        observer.observe(container);
        if (panelRef.current) observer.observe(panelRef.current);
        window.addEventListener("resize", update);
        window.addEventListener("scroll", update, true);

        return () => {
            observer.disconnect();
            window.removeEventListener("resize", update);
            window.removeEventListener("scroll", update, true);
        };
    }, [container, sheet, stateId]);

    useEffect(() => {
        setScope("state");
        panelRef.current?.focus({ preventScroll: true });
    }, [stateId]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                onClose(stateId, "escape");
                return;
            }

            if (event.key !== "Tab" || !sheet || !panelRef.current) return;

            const focusables = Array.from(
                panelRef.current.querySelectorAll<HTMLElement>(
                    'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])'
                )
            );
            if (focusables.length === 0) return;

            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        const handlePointerDown = (event: PointerEvent) => {
            const target = event.target;
            if (!(target instanceof Element)) return;
            if (panelRef.current?.contains(target)) return;
            if (target.closest("path.mx-state")) return;
            onClose(stateId, "outside");
        };

        document.addEventListener("keydown", handleKeyDown);
        document.addEventListener("pointerdown", handlePointerDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.removeEventListener("pointerdown", handlePointerDown);
        };
    }, [onClose, stateId, sheet]);

    const titleId = `mx-popover-title-${zone.zoneId}`;
    const color = getZoneColorVar(zone);
    const selectedStateName = zone.states.find((state) => state.id === stateId)?.name ?? stateId;
    const contactHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        `Consulta sobre ${zone.name}`
    )}`;

    const scopeEntries =
        scope === "zone"
            ? zone.distributors
            : zone.distributors.filter((distributor) => distributor.state === selectedStateName);
    const groups = groupDistributors(scopeEntries);
    const hasVisibleDistributors = groups.length > 0;
    const scopeLabel = scope === "zone" ? "toda la zona" : selectedStateName;

    const selectState = (nextStateId: string) => {
        setScope("state");
        if (nextStateId !== stateId) onStateChange(nextStateId);
    };

    const content = (
        <>
            {sheet && <div className="mx-popover-backdrop" aria-hidden="true" />}
            <div
                ref={panelRef}
                className={clsx(
                    "mx-popover bg-base-100 text-base-content border border-base-200 shadow-2xl rounded-2xl",
                    sheet && "mx-popover--sheet"
                )}
                style={!sheet && position ? { top: position.top, left: position.left } : undefined}
                role="dialog"
                aria-modal={sheet}
                aria-labelledby={titleId}
                tabIndex={-1}
            >
                <span className="sr-only" aria-live="polite">
                    {`Distribuidores de ${zone.name}. ${scopeLabel}: ${groups.length} empresa${
                        groups.length === 1 ? "" : "s"
                    }.`}
                </span>

                {!sheet && arrow && (
                    <span
                        className={clsx("mx-popover__arrow", `mx-popover__arrow--${arrow.side}`)}
                        style={{ top: arrow.offset }}
                        aria-hidden="true"
                    />
                )}

                <div className="mx-popover__bar" style={{ background: color }} />

                <div className="mx-popover__scroll">
                    <div className="mx-popover__body">
                        <div className="mx-popover__head">
                            <div className="min-w-0">
                                <p className="mx-popover__eyebrow">Red de distribución</p>
                                <h3 id={titleId} className="mx-popover__title font-staatliches">
                                    {zone.name}
                                </h3>
                                <p className="mx-popover__state">
                                    <MapPin size={13} aria-hidden="true" />{" "}
                                    {scope === "zone"
                                        ? `Toda la zona · ${zone.states.length} estados`
                                        : selectedStateName}
                                </p>
                            </div>
                            <button
                                type="button"
                                className="mx-popover__close"
                                onClick={() => onClose(stateId, "button")}
                                aria-label="Cerrar información de la zona"
                            >
                                <X size={18} aria-hidden="true" />
                            </button>
                        </div>

                        <div className="mx-popover__chips" role="group" aria-label="Explorar estados de la zona">
                            {zone.states.map((state) => (
                                <button
                                    key={state.id}
                                    type="button"
                                    className={clsx(
                                        "mx-popover__chip",
                                        scope === "state" && state.id === stateId && "mx-popover__chip--current"
                                    )}
                                    aria-pressed={scope === "state" && state.id === stateId}
                                    onClick={() => selectState(state.id)}
                                    style={
                                        scope === "state" && state.id === stateId
                                            ? {
                                                  borderColor: color,
                                                  background: `color-mix(in srgb, ${color} 22%, transparent)`,
                                              }
                                            : undefined
                                    }
                                >
                                    {state.name}
                                </button>
                            ))}
                            <button
                                type="button"
                                className={clsx(
                                    "mx-popover__chip mx-popover__chip--all",
                                    scope === "zone" && "mx-popover__chip--current"
                                )}
                                aria-pressed={scope === "zone"}
                                onClick={() => setScope("zone")}
                                style={
                                    scope === "zone"
                                        ? {
                                              borderColor: color,
                                              background: `color-mix(in srgb, ${color} 22%, transparent)`,
                                          }
                                        : undefined
                                }
                            >
                                Toda la zona
                            </button>
                        </div>

                        <p className="mx-popover__label">
                            Distribuidores en {scopeLabel} ({groups.length})
                        </p>

                        {hasVisibleDistributors ? (
                            <ul className="mx-popover__list">
                                {groups.map((group) => {
                                    const coverageEntry =
                                        scope === "state" ? group.entries[0] : null;
                                    const meta =
                                        scope === "zone"
                                            ? describeZoneGroup(group.entries)
                                            : describeStateEntry(group.entries[0]);
                                    const presences = groupPresence(group.entries);
                                    const hasCoverageAreas = group.entries.some(
                                        (entry) => Boolean(entry.coverageAreas?.length)
                                    );
                                    const websiteUrl = group.entries.find(
                                        (entry) => entry.distributorWebsiteUrl
                                    )?.distributorWebsiteUrl;

                                    return (
                                        <li key={group.name} className="mx-popover__item">
                                            <DistributorAvatar
                                                distributor={group.entries[0]}
                                                color={color}
                                            />
                                            <div className="min-w-0 flex-1">
                                                <p className="mx-popover__distributor">
                                                    {group.name}
                                                </p>

                                                <div className="mx-popover__tags">
                                                    {presences.map((presence) => (
                                                        <span
                                                            key={presence}
                                                            className={clsx(
                                                                "mx-popover__tag",
                                                                `mx-popover__tag--${presence}`
                                                            )}
                                                        >
                                                            {PRESENCE_LABELS[presence]}
                                                        </span>
                                                    ))}
                                                    {hasCoverageAreas && !presences.includes("coverage") && (
                                                        <span className="mx-popover__tag mx-popover__tag--coverage">
                                                            Cobertura
                                                        </span>
                                                    )}
                                                </div>

                                                <p className="mx-popover__meta">{meta}</p>

                                                {coverageEntry?.coverageAreas?.length ? (
                                                    <details
                                                        className="mx-popover__coverage"
                                                        open={coverageEntry.presence === "coverage"}
                                                    >
                                                        <summary>
                                                            Cobertura en{" "}
                                                            {coverageEntry.coverageAreas.length}{" "}
                                                            {coverageEntry.coverageAreas.length === 1
                                                                ? "municipio"
                                                                : "municipios"}
                                                        </summary>
                                                        <p>{joinList(coverageEntry.coverageAreas)}</p>
                                                    </details>
                                                ) : null}

                                                {websiteUrl && (
                                                    <a
                                                        className="mx-popover__site"
                                                        href={websiteUrl}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                    >
                                                        Sitio web{" "}
                                                        <ExternalLink size={12} aria-hidden="true" />
                                                        <span className="sr-only">
                                                            {" "}
                                                            de {group.name} (se abre en otra pestaña)
                                                        </span>
                                                    </a>
                                                )}
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        ) : (
                            <div className="mx-popover__empty">
                                <p>
                                    {scope === "zone"
                                        ? "No hay sucursales de distribuidores registradas en esta zona."
                                        : `No hay sucursales de distribuidores registradas en ${selectedStateName}.`}
                                </p>
                                <p className="mx-popover__empty-note">
                                    Escríbenos para consultar la cobertura de tu zona.
                                </p>
                                {scope === "state" && zone.distributors.length > 0 && (
                                    <button
                                        type="button"
                                        className="mx-popover__secondary"
                                        onClick={() => setScope("zone")}
                                    >
                                        Ver distribuidores de toda la zona
                                    </button>
                                )}
                                <a href={contactHref} className="mx-popover__cta">
                                    <Mail size={15} aria-hidden="true" /> Solicitar cobertura
                                </a>
                            </div>
                        )}

                        {hasVisibleDistributors && (
                            <a href={contactHref} className="mx-popover__contact">
                                <Mail size={15} aria-hidden="true" />
                                ¿Quieres distribuir en esta zona? Escríbenos
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </>
    );

    // El sheet es fixed: se saca del árbol para que ningún transform ancestral
    // (como la animación de entrada de la página) lo convierta en containing block.
    return sheet ? createPortal(content, document.body) : content;
};

export default ZonePopover;
