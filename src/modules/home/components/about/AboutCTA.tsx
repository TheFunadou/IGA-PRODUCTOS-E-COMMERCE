import { Link } from "react-router-dom";
import { FaArrowRight, FaHandshake } from "react-icons/fa6";
import { StampBadge } from "../../design/shared";

const AboutCTA = () => (
    <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl bg-blue-950 px-6 py-6 shadow-md sm:px-10 sm:py-7 lg:flex-row lg:items-center">
        <div className="flex min-w-0 items-center gap-5">
            <StampBadge icon={FaHandshake} className="text-white" />
            <div className="min-w-0">
                <p className="text-lg font-black leading-snug text-white sm:text-xl">
                    ¿Necesitas maquila o productos certificados?
                </p>
                <p className="mt-1 hidden text-sm text-white/70 sm:block sm:text-base">
                    Cuéntanos qué proyecto tienes en mente y te ayudamos a
                    encontrar la solución.
                </p>
            </div>
        </div>

        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Link
                to="/contacto"
                className="btn btn-primary btn-md gap-2 rounded-xl"
            >
                Contactar a un asesor
                <FaArrowRight className="text-xs" aria-hidden="true" />
            </Link>
            <Link
                to="/certificaciones"
                className="btn btn-md gap-2 rounded-xl border border-white/25 bg-transparent text-white hover:border-white/40 hover:bg-white/10"
            >
                Ver certificaciones
            </Link>
        </div>
    </div>
);

export default AboutCTA;
