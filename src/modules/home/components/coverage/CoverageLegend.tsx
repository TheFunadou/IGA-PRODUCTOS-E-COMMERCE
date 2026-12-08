import clsx from "clsx";
import { getZoneColorVar, TOTAL_COVERED_STATES, ZONES } from "../../data/coverageZones";

interface CoverageLegendProps {
    activeZoneId?: string | null;
    onSelectZone: (zoneId: string | null) => void;
}

/** Clave cromática y selector alternativo al mapa: al elegir una zona se abre
 *  la misma ficha que al tocar un estado. */
const CoverageLegend = ({ activeZoneId, onSelectZone }: CoverageLegendProps) => (
    <div className="mx-legend mt-5 pt-4 border-t border-base-200">
        <div className="flex items-baseline justify-between gap-2 mb-3">
            <p className="text-xs sm:text-sm font-bold text-base-content/70">Explora por zona</p>
            <p className="text-[10px] uppercase tracking-widest text-base-content/45 font-semibold">
                {ZONES.length} zonas · {TOTAL_COVERED_STATES} estados
            </p>
        </div>
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {ZONES.map((zone) => {
                const active = zone.zoneId === activeZoneId;

                return (
                    <li key={zone.zoneId}>
                        <button
                            type="button"
                            onClick={() => onSelectZone(active ? null : zone.zoneId)}
                            aria-pressed={active}
                            className={clsx(
                                "flex w-full items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all duration-150",
                                "hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                                active
                                    ? "border-primary/40 bg-primary/10 shadow-sm"
                                    : "border-base-200 bg-base-100 hover:border-primary/30"
                            )}
                        >
                            <span
                                className="mx-legend__swatch"
                                style={{ background: getZoneColorVar(zone) }}
                                aria-hidden="true"
                            />
                            <span className="min-w-0 flex-1 leading-tight">
                                <span className="block truncate text-[11px] font-bold text-base-content">
                                    {zone.name.replace(/^Zona\s+/, "")}
                                </span>
                                <span className="block text-[10px] text-base-content/55">
                                    {zone.states.length} {zone.states.length === 1 ? "estado" : "estados"}
                                </span>
                            </span>
                        </button>
                    </li>
                );
            })}
        </ul>
    </div>
);

export default CoverageLegend;
