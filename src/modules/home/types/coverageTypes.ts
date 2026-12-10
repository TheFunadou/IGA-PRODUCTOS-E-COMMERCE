/** Claves de color permitidas en coverageZones.json. Cada clave apunta a una
 *  custom property definida en `.mx-map` (ver App.css). */
export type ZoneColor =
    | "sky"
    | "purple"
    | "orange"
    | "grass"
    | "navy"
    | "green"
    | "wine"
    | "yellow";

/** Referencia a un estado del SVG. `id` debe coincidir exactamente con el
 *  atributo `id` del `<path>` en src/assets/coverage/mexico.svg. */
export interface CoverageStateRef {
    id: string;
    name: string;
}

/** Cómo está presente un distribuidor en un estado:
 *  - branch: sucursal u centro de operación confirmado.
 *  - commercial: oficina comercial sin sucursal.
 *  - coverage: cobertura declarada, sin presencia física confirmada. */
export type DistributorPresence = "branch" | "commercial" | "coverage";

/** Una entrada por empresa y estado. Las ciudades se agrupan para no repetir
 *  la misma ficha por cada sucursal. */
export interface Distributor {
    zoneId: string;
    distributorName: string;
    distributorInitials: string;
    state: string;
    cities: string[];
    coverageAreas?: string[];
    presence: DistributorPresence;
    branchCount?: number;
    coverageNote?: string;
    distributorLogo: string;
    distributorWebsiteUrl: string;
}

export interface CoverageZone {
    zoneId: string;
    name: string;
    color: ZoneColor;
    states: CoverageStateRef[];
    distributors: Distributor[];
}
