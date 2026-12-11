import { Link } from "react-router-dom";
import {
    FaArrowRight,
    FaBoxOpen,
    FaCircleQuestion,
    FaMapLocationDot,
    FaRotateLeft,
} from "react-icons/fa6";

const supportLinks = [
    {
        label: "Consultar mi pedido",
        hint: "Rastrea tu compra",
        to: "/consultar-mi-orden",
        icon: FaBoxOpen,
    },
    {
        label: "Preguntas frecuentes",
        hint: "Respuestas rápidas",
        to: "/preguntas-frecuentes",
        icon: FaCircleQuestion,
    },
    {
        label: "Política de devoluciones",
        hint: "Garantías y procesos",
        to: "/politica-de-devolucion",
        icon: FaRotateLeft,
    },
    {
        label: "Cobertura y distribuidores",
        hint: "Dónde estamos",
        to: "/cobertura",
        icon: FaMapLocationDot,
    },
] as const;

const ContactSupportLinks = () => (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {supportLinks.map(({ label, hint, to, icon: Icon }) => (
            <Link
                key={to}
                to={to}
                className="group flex items-center gap-3 rounded-2xl border border-base-200 bg-base-100 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-dashed border-primary/30 bg-primary/10 text-primary">
                    <Icon className="text-lg" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold leading-snug text-base-content">
                        {label}
                    </span>
                    <span className="mt-0.5 block text-xs text-base-content/65">
                        {hint}
                    </span>
                </span>
                <FaArrowRight
                    className="shrink-0 text-[11px] text-base-content/30 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                />
            </Link>
        ))}
    </div>
);

export default ContactSupportLinks;
