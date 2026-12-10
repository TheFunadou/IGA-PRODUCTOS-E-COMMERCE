import amarineLogo from "../../../assets/distributors/amerine-logo.webp";
import bimeLogo from "../../../assets/distributors/bime-logo.webp";
import medinaLogo from "../../../assets/distributors/contenedores-y-senalamientos-medina-logo.webp";
import ferreshopLogo from "../../../assets/distributors/ferreshop-logo.webp";
import myersLogo from "../../../assets/distributors/myers-logo.webp";
import priosaLogo from "../../../assets/distributors/priosa-logo.webp";
import svaLogo from "../../../assets/distributors/sva-logo.webp";
import vallenLogo from "../../../assets/distributors/vallen-logo.webp";

/** Normaliza el nombre para tolerar acentos, mayúsculas y separadores
 *  distintos entre el JSON de cobertura y los logos del carrusel. */
const normalizeName = (name: string): string =>
    name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim();

const DISTRIBUTOR_LOGOS: Record<string, string> = {
    myers: myersLogo,
    priosa: priosaLogo,
    "contenedores y senalamientos medina": medinaLogo,
    bime: bimeLogo,
    vallen: vallenLogo,
    sva: svaLogo,
    "sva mexico": svaLogo,
    ferreshop: ferreshopLogo,
    "a marine services": amarineLogo,
    "amarine services": amarineLogo,
};

/** Devuelve el logo empaquetado del distribuidor o `undefined` si aún no
 *  tiene una imagen asignada (en ese caso la ficha muestra sus iniciales). */
export const getDistributorLogo = (name: string): string | undefined =>
    DISTRIBUTOR_LOGOS[normalizeName(name)];
