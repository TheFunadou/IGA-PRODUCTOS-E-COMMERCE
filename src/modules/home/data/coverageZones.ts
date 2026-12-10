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
    const seenDistributorStates = new Set<string>();
    const validPresence = new Set(["branch", "commercial", "coverage"]);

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

        const stateNames = new Set(zone.states.map((state) => state.name));

        for (const distributor of zone.distributors) {
            if (distributor.zoneId !== zone.zoneId) {
                throw new Error(
                    `coverageZones.json: ${distributor.distributorName} tiene zoneId "${distributor.zoneId}" pero está en ${zone.zoneId}`
                );
            }

            if (!validPresence.has(distributor.presence)) {
                throw new Error(
                    `coverageZones.json: presencia desconocida "${distributor.presence}" en ${distributor.distributorName}`
                );
            }

            if (!stateNames.has(distributor.state)) {
                throw new Error(
                    `coverageZones.json: ${distributor.distributorName} tiene el estado "${distributor.state}", que no pertenece a ${zone.zoneId}`
                );
            }

            if (distributor.presence !== "coverage" && distributor.cities.length === 0) {
                throw new Error(
                    `coverageZones.json: ${distributor.distributorName} (${distributor.state}) no tiene ciudades`
                );
            }

            if (
                distributor.presence === "coverage" &&
                distributor.cities.length === 0 &&
                !distributor.coverageAreas?.length &&
                !distributor.coverageNote
            ) {
                throw new Error(
                    `coverageZones.json: ${distributor.distributorName} (${distributor.state}) no describe su cobertura`
                );
            }

            if (
                distributor.branchCount !== undefined &&
                distributor.branchCount < distributor.cities.length
            ) {
                throw new Error(
                    `coverageZones.json: ${distributor.distributorName} (${distributor.state}) tiene branchCount menor que sus ciudades`
                );
            }

            const key = `${distributor.zoneId}-${distributor.distributorName}-${distributor.state}`;
            if (seenDistributorStates.has(key)) {
                throw new Error(`coverageZones.json: distribuidor duplicado ${key}`);
            }
            seenDistributorStates.add(key);

            if (distributor.distributorName.includes("EJEMPLO")) {
                throw new Error(
                    `coverageZones.json: ${distributor.distributorName} sigue usando datos de ejemplo`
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

/** Estados con al menos una sucursal física confirmada. No cuenta la cobertura
 *  declarada. */
export const STATES_WITH_DISTRIBUTORS = new Set(
    ZONES.flatMap((zone) =>
        zone.distributors
            .filter((distributor) => distributor.presence === "branch")
            .map((distributor) => distributor.state)
    )
).size;

export const getZoneById = (zoneId: string): CoverageZone | undefined =>
    ZONES.find((zone) => zone.zoneId === zoneId);

export const getZoneColorVar = (zone: CoverageZone): string => ZONE_COLOR_VARS[zone.color];
