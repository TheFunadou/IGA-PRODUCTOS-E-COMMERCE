import { Link } from "react-router-dom";
import {
    FaArrowRight,
    FaEnvelope,
    FaMapLocationDot,
    FaPhone,
} from "react-icons/fa6";
import {
    contactDetails,
    MAPS_DIRECTIONS_URL,
    MAPS_EMBED_URL,
} from "../../data/about";

const FindUs = () => (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.85fr)]">
        <div className="overflow-hidden rounded-2xl border border-base-200 bg-base-100 shadow-sm">
            <iframe
                src={MAPS_EMBED_URL}
                title="Ubicación de IGA Productos en Coatzacoalcos, Veracruz"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-60 w-full sm:h-96 lg:h-full lg:min-h-[26rem]"
            />
        </div>

        <div className="flex flex-col rounded-2xl border border-base-200 bg-base-100 p-4 shadow-sm sm:p-6">
            <span className="hidden size-11 place-items-center rounded-full border border-dashed border-primary/40 bg-primary/10 text-primary sm:grid">
                <FaMapLocationDot className="text-xl" aria-hidden="true" />
            </span>
            <h3 className="font-staatliches text-2xl tracking-wide text-base-content sm:mt-4 sm:text-3xl">
                Coatzacoalcos, Veracruz
            </h3>
            <p className="mt-1 hidden text-sm leading-6 text-base-content/60 sm:block">
                Visítanos en nuestras instalaciones. Agenda una visita o
                contáctanos para conocer más sobre nuestras capacidades.
            </p>

            <div className="mt-4 space-y-2.5 border-t border-base-200 pt-3 text-sm sm:mt-5 sm:pt-4">
                <a
                    href={contactDetails.phoneHref}
                    className="flex items-center gap-2.5 text-base-content/70 transition-colors hover:text-primary"
                >
                    <FaPhone className="shrink-0 text-primary" aria-hidden="true" />
                    {contactDetails.phoneDisplay}
                </a>
                <a
                    href={contactDetails.emailHref}
                    className="flex items-start gap-2.5 break-words text-base-content/70 transition-colors hover:text-primary"
                >
                    <FaEnvelope
                        className="mt-1 shrink-0 text-primary"
                        aria-hidden="true"
                    />
                    {contactDetails.email}
                </a>
            </div>

            <div className="mt-auto flex flex-col gap-2 pt-4 sm:flex-row sm:pt-5">
                <a
                    href={MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm gap-2 rounded-xl sm:btn-md"
                >
                    Cómo llegar
                    <FaArrowRight className="text-xs" aria-hidden="true" />
                </a>
                <Link
                    to="/contacto"
                    className="btn btn-sm gap-2 rounded-xl border border-base-300 bg-base-100 text-base-content hover:border-primary/40 hover:bg-base-200 sm:btn-md"
                >
                    Contacto
                </Link>
            </div>
        </div>
    </div>
);

export default FindUs;
