import {
    FaArrowRight,
    FaEnvelope,
    FaMapLocationDot,
    FaPhone,
    FaWhatsapp,
} from "react-icons/fa6";
import {
    contactDetails,
    MAPS_DIRECTIONS_URL,
    MAPS_EMBED_URL,
} from "../../data/contact";
import { trackLead } from "../../../analytics/MetaEvents";

const visitWhatsAppHref = `${contactDetails.whatsappHref}?text=${encodeURIComponent(
    "Hola, quiero agendar una visita a sus instalaciones. ¿Me pueden apoyar con la disponibilidad?"
)}`;

const ContactVisit = () => (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.9fr)]">
        <div className="order-2 overflow-hidden rounded-2xl border border-base-200 bg-base-100 shadow-sm lg:order-1">
            <iframe
                src={MAPS_EMBED_URL}
                title="Ubicación de Iga Productos en Coatzacoalcos, Veracruz"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-72 w-full sm:h-96 lg:h-full lg:min-h-[22rem]"
            />
        </div>

        <div className="order-1 flex flex-col rounded-2xl border border-base-200 bg-base-100 p-4 shadow-sm sm:p-6 lg:order-2">
            <span className="hidden size-11 place-items-center rounded-full border border-dashed border-primary/40 bg-primary/10 text-primary sm:grid">
                <FaMapLocationDot
                    className="text-xl"
                    aria-hidden="true"
                />
            </span>
            <h3 className="font-staatliches text-2xl tracking-wide text-base-content sm:mt-4 sm:text-3xl">
                Coatzacoalcos, Veracruz
            </h3>
            <p className="mt-1 hidden text-sm leading-6 text-base-content/70 sm:block">
                Visítanos en nuestras instalaciones. Agenda una visita o
                contáctanos para conocer más sobre nuestras capacidades.
            </p>

            <div className="mt-4 space-y-2.5 border-t border-base-200 pt-3 text-sm sm:mt-5 sm:pt-4">
                <a
                    href={contactDetails.phoneHref}
                    onClick={() => trackLead("contact_visit_phone")}
                    className="flex items-center gap-2.5 text-base-content/75 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                    <FaPhone
                        className="shrink-0 text-primary"
                        aria-hidden="true"
                    />
                    {contactDetails.phoneDisplay}
                </a>
                <a
                    href={contactDetails.emailHref}
                    onClick={() => trackLead("contact_visit_email")}
                    className="flex items-start gap-2.5 break-words text-base-content/75 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm min-h-11 gap-2 rounded-xl sm:btn-md"
                >
                    Cómo llegar
                    <FaArrowRight
                        className="text-xs"
                        aria-hidden="true"
                    />
                </a>
                <a
                    href={visitWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackLead("contact_visit_whatsapp")}
                    className="btn btn-sm min-h-11 gap-2 rounded-xl border border-base-300 bg-base-100 text-base-content hover:border-primary/40 hover:bg-base-200 sm:btn-md"
                >
                    <FaWhatsapp
                        className="text-base text-success"
                        aria-hidden="true"
                    />
                    Agendar visita
                </a>
            </div>
        </div>
    </div>
);

export default ContactVisit;
