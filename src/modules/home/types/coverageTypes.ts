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

/** Forma acordada para cada distribuidor en el JSON editable. */
export interface Distributor {
    zoneId: string;
    distributorName: string;
    state: string;
    city: string;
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
