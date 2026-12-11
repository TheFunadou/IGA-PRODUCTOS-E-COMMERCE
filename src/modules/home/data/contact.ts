import type { IconType } from "react-icons";
import { FaHandshake } from "react-icons/fa6";
import {
    MdAssignmentReturn,
    MdFeedback,
    MdMoreHoriz,
    MdReceiptLong,
    MdRequestQuote,
    MdShoppingCart,
} from "react-icons/md";

export type ContactReasonId =
    | "cotizacion"
    | "pedido"
    | "devoluciones"
    | "facturacion"
    | "distribuidores"
    | "quejas"
    | "otro";

export interface ContactReasonField {
    id: string;
    label: string;
    placeholder: string;
    required?: boolean;
    textarea?: boolean;
}

export interface ContactReasonHelper {
    label: string;
    to: string;
}

export interface ContactReason {
    id: ContactReasonId;
    label: string;
    description: string;
    icon: IconType;
    subject: string;
    fields: readonly ContactReasonField[];
    helper?: ContactReasonHelper;
}

const WHATSAPP_E164 = "529211963246";

/**
 * Fuente única de datos de contacto.
 * Se usa el número que ya compartían About, Footer, pedidos y pagos.
 * El navbar muestra otro teléfono (921 215 8300) que sigue pendiente de
 * confirmar; no se presenta aquí para no mezclar canales sin validar.
 */
export const contactDetails = {
    phoneDisplay: "+52 921 196 3246",
    phoneHref: "tel:+529211963246",
    email: "atencionaclientes@igaproductos.com",
    emailHref: "mailto:atencionaclientes@igaproductos.com",
    whatsappDisplay: "+52 921 196 3246",
    whatsappHref: `https://wa.me/${WHATSAPP_E164}`,
} as const;

export const responseTime = "24–48 horas hábiles";

export const MAPS_EMBED_URL =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3792.2144464596627!2d-94.45448402407892!3d18.10788558164854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85e98343453e5afd%3A0x22e09f3a6b82a914!2sIga%20Productos!5e0!3m2!1ses-419!2smx!4v1787605846475!5m2!1ses-419!2smx";

export const MAPS_DIRECTIONS_URL =
    "https://www.google.com/maps/dir/?api=1&destination=18.10788558164854,-94.45448402407892";

const contactReasonsBase: readonly ContactReason[] = [
    {
        id: "cotizacion",
        label: "Cotización",
        description: "Productos, volumen y especificaciones.",
        icon: MdRequestQuote,
        subject: "Solicitud de cotización",
        fields: [
            {
                id: "product",
                label: "Producto o servicio",
                placeholder: "Ej. casco de seguridad CAS1-AI-002",
                required: true,
            },
            {
                id: "quantity",
                label: "Cantidad aproximada",
                placeholder: "Ej. 100 piezas",
            },
        ],
    },
    {
        id: "pedido",
        label: "Mi pedido",
        description: "Estado, cambios o incidencias de una compra.",
        icon: MdShoppingCart,
        subject: "Soporte con mi pedido",
        helper: {
            label: "Rastrear mi pedido",
            to: "/consultar-mi-orden",
        },
        fields: [
            {
                id: "orderNumber",
                label: "Número de pedido",
                placeholder: "Si lo tienes a la mano",
            },
        ],
    },
    {
        id: "devoluciones",
        label: "Devoluciones",
        description: "Garantías y política de devolución.",
        icon: MdAssignmentReturn,
        subject: "Solicitud de devolución",
        helper: {
            label: "Consultar política de devoluciones",
            to: "/politica-de-devolucion",
        },
        fields: [
            {
                id: "orderNumber",
                label: "Número de pedido",
                placeholder: "Si lo tienes a la mano",
            },
            {
                id: "product",
                label: "Producto",
                placeholder: "Nombre o SKU del producto",
            },
        ],
    },
    {
        id: "facturacion",
        label: "Facturación",
        description: "Facturas, RFC y datos fiscales.",
        icon: MdReceiptLong,
        subject: "Solicitud de facturación",
        fields: [
            {
                id: "orderNumber",
                label: "Número de pedido",
                placeholder: "Si lo tienes a la mano",
            },
            {
                id: "fiscalData",
                label: "RFC o razón social",
                placeholder: "Datos para la factura",
            },
        ],
    },
    {
        id: "distribuidores",
        label: "Distribuidores",
        description: "Quiero vender productos IGA.",
        icon: FaHandshake,
        subject: "Quiero ser distribuidor",
        helper: {
            label: "Ver cobertura y distribuidores",
            to: "/cobertura",
        },
        fields: [
            {
                id: "city",
                label: "Ciudad y estado",
                placeholder: "Ej. Coatzacoalcos, Veracruz",
                required: true,
            },
            {
                id: "businessLine",
                label: "Giro de tu negocio",
                placeholder: "Ej. seguridad industrial",
            },
        ],
    },
    {
        id: "quejas",
        label: "Quejas y sugerencias",
        description: "Tu opinión nos ayuda a mejorar.",
        icon: MdFeedback,
        subject: "Queja o sugerencia",
        fields: [],
    },
    {
        id: "otro",
        label: "Otro asunto",
        description: "Escríbenos y te dirigimos con la persona correcta.",
        icon: MdMoreHoriz,
        subject: "Contacto general",
        fields: [
            {
                id: "customSubject",
                label: "Asunto",
                placeholder: "¿De qué quieres hablar?",
                required: true,
            },
        ],
    },
];

export const contactReasons = contactReasonsBase;

export const mainContactReasons = contactReasonsBase.filter(
    (reason) => reason.id !== "otro"
);

export const getContactReason = (
    id: ContactReasonId | null | undefined
): ContactReason | null => contactReasons.find((reason) => reason.id === id) ?? null;

const clean = (value: string | undefined) => value?.trim() ?? "";

export const buildContactSubject = (
    reason: ContactReason,
    values: Record<string, string>
) => {
    const customSubject = clean(values.customSubject);
    if (customSubject) return `${reason.subject}: ${customSubject}`;

    const company = clean(values.company);
    return company ? `${reason.subject} — ${company}` : reason.subject;
};

export const buildContactMessage = (
    reason: ContactReason,
    values: Record<string, string>,
    options: { placeholders?: boolean } = {}
) => {
    const { placeholders = true } = options;
    const name = clean(values.name) || (placeholders ? "[tu nombre]" : "");
    const company = clean(values.company);
    const contact = clean(values.contact) || (placeholders ? "[tu correo o teléfono]" : "");
    const message = clean(values.message) || (placeholders ? "[cuéntanos qué necesitas]" : "");

    const extraLines = reason.fields
        .filter((field) => field.id !== "customSubject")
        .flatMap((field) => {
            const value = clean(values[field.id]);
            if (!value && !placeholders) return [];
            return [`${field.label}: ${value || `[${field.label.toLowerCase()}]`}`];
        });

    const lines = [
        `Asunto: ${buildContactSubject(reason, values)}`,
        "",
        "Hola, equipo de IGA:",
        "",
        `Mi nombre es ${name}.`,
    ];

    if (company) lines.push(`Empresa: ${company}.`);
    if (contact) lines.push(`Contacto: ${contact}.`);

    lines.push(`Motivo: ${reason.label}.`);

    if (extraLines.length > 0) {
        lines.push(...extraLines.map((line) => `${line}.`));
    }

    if (message) {
        lines.push("", message);
    }

    lines.push("", "Quedo al pendiente de su respuesta.");

    return lines.join("\n");
};

export const buildWhatsAppHref = (message: string) =>
    `${contactDetails.whatsappHref}?text=${encodeURIComponent(message)}`;

export const buildEmailHref = (subject: string, body: string) =>
    `${contactDetails.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
