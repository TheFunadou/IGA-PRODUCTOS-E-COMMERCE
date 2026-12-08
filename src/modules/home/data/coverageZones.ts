import coverageData from "../json/coverageZones.json";
import type { CoverageZone, ZoneColor } from "../types/coverageTypes";

/** Cada color del JSON resuelve a una custom property declarada en `.mx-map`. */
const ZONE_COLOR_VARS: Record<ZoneColor, string> = {
    sky: "var(--zone-noroeste)",
    purple: "var(--zone-norte)",
    orange: "var(--zone-noreste)",
    grass: "var(--zone-bajio)",
    navy: "var(--zone-centro)",
    green: "var(--zone-golfo)",
    wine: "var(--zone-sur)",
    yellow: "var(--zone-peninsula)",
};

const rawZones = coverageData.zones as CoverageZone[];

/** Validación ligera en desarrollo: evita que un typo en el JSON pase desapercibido. */
if (import.meta.env.DEV) {
    const seenStateIds = new Set<string>();

    for (const zone of rawZones) {
        if (!(zone.color in ZONE_COLOR_VARS)) {
            throw new Error(`coverageZones.json: color desconocido "${zone.color}" en ${zone.zoneId}`);
        }

        for (const state of zone.states) {
            if (seenStateIds.has(state.id)) {
                throw new Error(`coverageZones.json: el estado ${state.id} está duplicado`);
            }
            seenStateIds.add(state.id);
        }

        for (const distributor of zone.distributors) {
            if (distributor.zoneId !== zone.zoneId) {
                throw new Error(
                    `coverageZones.json: ${distributor.distributorName} tiene zoneId "${distributor.zoneId}" pero está en ${zone.zoneId}`
                );
            }
        }
    }
}

export const ZONES: readonly CoverageZone[] = rawZones;

export const STATE_TO_ZONE: ReadonlyMap<string, CoverageZone> = new Map(
    ZONES.flatMap((zone) => zone.states.map((state) => [state.id, zone] as const))
);

export const TOTAL_COVERED_STATES = ZONES.reduce((total, zone) => total + zone.states.length, 0);

export const getZoneById = (zoneId: string): CoverageZone | undefined =>
    ZONES.find((zone) => zone.zoneId === zoneId);

export const getZoneColorVar = (zone: CoverageZone): string => ZONE_COLOR_VARS[zone.color];
