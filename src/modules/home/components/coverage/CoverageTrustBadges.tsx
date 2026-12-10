import { FaHandshake, FaHeadset, FaMapLocationDot, FaShieldHalved } from "react-icons/fa6";
import { STATES_WITH_DISTRIBUTORS } from "../../data/coverageZones";

/* Misma gramática visual que TrustStrip (2x2 en mobile, fila en md+), pero con
   los argumentos de confianza propios de la sección de cobertura. */
const CoverageTrustBadges = () => {
    const badges = [
        { icon: FaShieldHalved, label: "ISO 9001:2015", sub: "Calidad certificada" },
        { icon: FaMapLocationDot, label: "Cobertura municipal", sub: "Municipios atendidos" },
        {
            icon: FaHandshake,
            label: "Red de distribuidores",
            sub: `${STATES_WITH_DISTRIBUTORS} estados con sucursal`,
        },
        { icon: FaHeadset, label: "Atención dedicada", sub: "Asesor disponible" },
    ];

    return (
        <div className="grid grid-cols-2 items-stretch gap-2 mt-4 pt-4 border-t border-base-200 md:flex md:flex-wrap">
            {badges.map(({ icon: Icon, label, sub }) => (
                <div
                    key={label}
                    className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-base-200/40 border border-base-200 md:flex-1 md:w-fit md:min-w-47.5"
                >
                    <Icon className="text-primary shrink-0" aria-hidden="true" />
                    <div className="min-w-0 leading-tight">
                        <p className="text-xs font-bold text-base-content">{label}</p>
                        <p className="text-[10px] text-base-content/55">{sub}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default CoverageTrustBadges;
