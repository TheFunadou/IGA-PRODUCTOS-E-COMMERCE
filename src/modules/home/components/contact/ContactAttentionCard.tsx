import type { ElementType, ReactNode } from "react";
import clsx from "clsx";
import {
    FaArrowRight,
    FaEnvelope,
    FaMapLocationDot,
    FaPhone,
    FaWhatsapp,
} from "react-icons/fa6";
import {
    contactDetails,
    responseTime,
} from "../../data/contact";
import { trackLead } from "../../../analytics/MetaEvents";

interface ChannelCellProps {
    icon: ElementType;
    label: string;
    value: ReactNode;
    hint: string;
    href?: string;
    external?: boolean;
    onClick?: () => void;
    tone?: "whatsapp" | "primary" | "neutral";
}

const toneClasses = {
    whatsapp: "bg-success/10 text-success",
    primary: "bg-primary/10 text-primary",
    neutral: "bg-base-200 text-base-content/60",
} as const;

const ChannelCell = ({
    icon: Icon,
    label,
    value,
    hint,
    href,
    external = false,
    onClick,
    tone = "primary",
}: ChannelCellProps) => {
    const content = (
        <>
            <span
                className={clsx(
                    "grid size-9 shrink-0 place-items-center rounded-xl sm:size-10",
                    toneClasses[tone]
                )}
            >
                <Icon className="text-lg sm:text-xl" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-base-content/65">
                    {label}
                </span>
                <span className="mt-0.5 block break-words text-[13px] font-bold leading-snug text-base-content sm:mt-1 sm:text-[15px]">
                    {value}
                </span>
                <span className="mt-0.5 block text-[11px] leading-4 text-base-content/65 sm:text-xs sm:leading-5">
                    {hint}
                </span>
            </span>
            {href && (
                <FaArrowRight
                    className="mt-1 hidden shrink-0 text-[11px] text-base-content/30 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary sm:block"
                    aria-hidden="true"
                />
            )}
        </>
    );

    if (href) {
        return (
            <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                onClick={onClick}
                className="group flex min-h-24 flex-col items-start gap-2 bg-base-100 px-3 py-3 transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:min-h-28 sm:flex-row sm:gap-3 sm:px-5 sm:py-4"
            >
                {content}
            </a>
        );
    }

    return (
        <div className="flex min-h-24 flex-col items-start gap-2 bg-base-100 px-3 py-3 sm:min-h-28 sm:flex-row sm:gap-3 sm:px-5 sm:py-4">
            {content}
        </div>
    );
};

const ContactAttentionCard = () => (
    <section
        aria-label="Canales de atención"
        className="relative z-20 mx-auto -mt-8 max-w-7xl px-4 sm:-mt-10 sm:px-6 lg:px-8"
    >
        <div className="overflow-hidden rounded-2xl border border-base-200 bg-base-100 shadow-xl shadow-blue-950/10">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-base-200 px-4 py-3 sm:px-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-base-content/50">
                    Mesa de atención
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
                    <span
                        className="size-1.5 rounded-full bg-primary"
                        aria-hidden="true"
                    />
                    Respuesta en {responseTime}
                </span>
            </div>

            <div className="grid grid-cols-2 gap-px bg-base-200 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,0.8fr)]">
                <ChannelCell
                    icon={FaWhatsapp}
                    label="WhatsApp"
                    value={contactDetails.whatsappDisplay}
                    hint="Escríbenos"
                    href={contactDetails.whatsappHref}
                    external
                    onClick={() => trackLead("contact_card_whatsapp")}
                    tone="whatsapp"
                />
                <ChannelCell
                    icon={FaPhone}
                    label="Teléfono"
                    value={contactDetails.phoneDisplay}
                    hint="Llámanos"
                    href={contactDetails.phoneHref}
                    onClick={() => trackLead("contact_card_phone")}
                    tone="primary"
                />
                <ChannelCell
                    icon={FaEnvelope}
                    label="Correo"
                    value={
                        <>
                            {contactDetails.email.split("@")[0]}@<wbr />
                            {contactDetails.email.split("@")[1]}
                        </>
                    }
                    hint="Envíanos un correo"
                    href={contactDetails.emailHref}
                    onClick={() => trackLead("contact_card_email")}
                    tone="primary"
                />
                <ChannelCell
                    icon={FaMapLocationDot}
                    label="Ubicación"
                    value="Coatzacoalcos"
                    hint="Veracruz · Ver mapa"
                    href="#visitanos"
                    tone="neutral"
                />
            </div>
        </div>
    </section>
);

export default ContactAttentionCard;
