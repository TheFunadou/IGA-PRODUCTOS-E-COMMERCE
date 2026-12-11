import Header1 from "../../../../assets/headers/HEADER_1.webp";
import { FaArrowRight, FaHeadset, FaShieldHalved, FaWhatsapp } from "react-icons/fa6";
import { IoLocationSharp } from "react-icons/io5";
import { MdPhone } from "react-icons/md";
import { HeroPill } from "../../design/shared";
import { contactDetails, responseTime } from "../../data/contact";
import { trackLead } from "../../../analytics/MetaEvents";

const ContactHero = () => (
    <section className="contact-hero relative isolate overflow-hidden bg-blue-950 text-white">
        <img
            src={Header1}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center] opacity-60"
        />
        <div
            className="absolute inset-0 -z-10 bg-linear-to-r from-blue-950 via-blue-950/90 to-blue-950/30"
            aria-hidden="true"
        />
        <div className="contact-hero__grid -z-10" aria-hidden="true" />
        <div
            className="contact-hero__glow contact-hero__glow--left -z-10"
            aria-hidden="true"
        />
        <div
            className="contact-hero__glow contact-hero__glow--right -z-10"
            aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-4 pb-20 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-center lg:px-8 lg:pb-28 lg:pt-20">
            <div className="min-w-0">
                <div className="animate-fade-in-up flex items-center gap-3">
                    <span
                        className="h-0.5 w-10 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                    />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-blue-200/80 sm:text-xs">
                        Atención a clientes
                    </span>
                </div>

                <h1 className="animate-fade-in-up animate-delay-100 mt-4 font-staatliches text-6xl leading-[0.95] tracking-wide text-white drop-shadow-lg sm:text-7xl lg:text-8xl">
                    Contacto
                </h1>

                <p className="animate-fade-in-up animate-delay-200 mt-4 max-w-xl text-sm leading-7 text-blue-100/90 sm:text-base">
                    Cotiza, resuelve dudas de tu pedido o agenda una visita. Un
                    equipo humano te responde normalmente en {responseTime}.
                </p>

                <div className="animate-fade-in-up animate-delay-300 mt-5 flex flex-wrap gap-2 sm:mt-6">
                    <HeroPill icon={<IoLocationSharp className="text-sm" />}>
                        Coatzacoalcos, Ver.
                    </HeroPill>
                    <HeroPill
                        icon={<FaShieldHalved className="text-sm text-primary" />}
                    >
                        ISO 9001:2015
                    </HeroPill>
                </div>

                <div className="animate-fade-in-up animate-delay-400 mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <a
                        href={contactDetails.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackLead("contact_hero_whatsapp")}
                        className="btn btn-success min-h-11 rounded-xl border-0 text-white hover:bg-green-600"
                    >
                        <FaWhatsapp className="text-lg" aria-hidden="true" />
                        Escribir por WhatsApp
                    </a>
                    <a
                        href="#preparar-mensaje"
                        className="btn min-h-11 rounded-xl border border-white/25 bg-white/5 text-white hover:border-white/40 hover:bg-white/10"
                    >
                        Preparar mensaje
                        <FaArrowRight className="text-sm" aria-hidden="true" />
                    </a>
                    <a
                        href={contactDetails.phoneHref}
                        onClick={() => trackLead("contact_hero_phone")}
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl px-1 text-xs font-semibold text-blue-100/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-sm"
                    >
                        <MdPhone className="text-base" aria-hidden="true" />
                        Llamar al {contactDetails.phoneDisplay}
                    </a>
                </div>
            </div>

            <div className="hidden justify-self-end lg:block">
                <div className="relative grid size-56 place-items-center rounded-full border border-dashed border-white/25 bg-white/5 xl:size-64">
                    <div
                        className="absolute inset-4 rounded-full border border-white/10"
                        aria-hidden="true"
                    />
                    <div
                        className="absolute inset-8 rounded-full border border-dashed border-primary/30"
                        aria-hidden="true"
                    />
                    <div className="relative flex flex-col items-center px-6 text-center">
                        <FaHeadset
                            className="text-4xl text-primary"
                            aria-hidden="true"
                        />
                        <p className="mt-3 font-staatliches text-2xl leading-none tracking-wide text-white">
                            Atención personalizada
                        </p>
                        <p className="mt-2 max-w-36 text-[11px] leading-4 text-blue-100/75">
                            Un equipo humano del otro lado.
                        </p>
                    </div>
                    <span className="absolute -bottom-2 rounded-full border border-white/20 bg-blue-950 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-100">
                        IGA Productos
                    </span>
                </div>
            </div>
        </div>
    </section>
);

export default ContactHero;
