import type { IconType } from "react-icons";
import { BiCertification, BiTargetLock } from "react-icons/bi";
import { IoDiamond } from "react-icons/io5";
import { TbEye } from "react-icons/tb";
import {
    FaAward,
    FaCalendarDays,
    FaFlag,
    FaGears,
    FaHelmetSafety,
    FaIndustry,
    FaShieldHalved,
    FaTruckFast,
} from "react-icons/fa6";
import CfeLogo from "../../../assets/aboutiga/cfe-logo.webp";
import PemexLogo from "../../../assets/aboutiga/pemex-logo.webp";
import ComprasMxLogo from "../../../assets/aboutiga/comprasmx-logo.webp";
import IMG1 from "../../../assets/expo/IMG-1.webp";
import IMG2 from "../../../assets/expo/IMG-2.webp";
import IMG3 from "../../../assets/expo/IMG-3.webp";
import IMG4 from "../../../assets/expo/IMG-4.webp";
import IMG5 from "../../../assets/expo/IMG-5.webp";
import IMG6 from "../../../assets/expo/IMG-6.webp";
import IMG7 from "../../../assets/expo/IMG-7.webp";
import IMG8 from "../../../assets/expo/IMG-8.webp";

export type PrincipleKey = "mision" | "vision" | "politica" | "valores";

export interface Principle {
    key: PrincipleKey;
    title: string;
    paragraphs: readonly string[];
    icon: IconType;
}

export const principles: readonly Principle[] = [
    {
        key: "mision",
        title: "Misión",
        paragraphs: [
            "Proporcionar a los clientes productos de protección personal que cumplan con las normas mexicanas para su uso, y procesos de fabricación por inyección; así como la extrusión soplo de envases, brindando asesoramiento de los mismos.",
            "Mantener una rentabilidad creciente y sostenible en los procesos, basados en el sistema de gestión de calidad propiciando la mejora continua de los mismos.",
        ],
        icon: BiTargetLock,
    },
    {
        key: "vision",
        title: "Visión",
        paragraphs: [
            "Ser una empresa líder en la fabricación y comercialización de equipos de protección personal; desarrollando proyectos innovadores en envases y contenedores que cumplan con normas internacionales que contribuyan con el medio ambiente, a través de productos reciclables y biodegradables.",
        ],
        icon: TbEye,
    },
    {
        key: "politica",
        title: "Política de Calidad",
        paragraphs: [
            "PLÁSTICOS DEL GOLFO SUR es una organización de la transformación de polímeros dedicada al proceso de inyección y/o extrusión soplo que garantiza la calidad de los productos dando cumplimiento a las especificaciones y normativas vigentes, asegurando la satisfacción de los clientes.",
            "Aplicando la mejora continua a través de la participación de todos sus colaboradores, para incrementar el valor agregado de nuestra organización, a través de la implementación de un sistema de gestión de calidad basado en la norma internacional ISO 9001:2015.",
        ],
        icon: BiCertification,
    },
    {
        key: "valores",
        title: "Valores",
        paragraphs: [
            "IGA es una empresa que se compromete a brindar productos de calidad, innovación y sostenibilidad, manteniendo un alto nivel de servicio al cliente y comprometida con el desarrollo sostenible.",
        ],
        icon: IoDiamond,
    },
];

export interface AboutFact {
    value: string;
    label: string;
    icon: IconType;
}

export const aboutFacts: readonly AboutFact[] = [
    {
        value: "1999",
        label: "Fundación en Coatzacoalcos, Ver.",
        icon: FaCalendarDays,
    },
    {
        value: "2003",
        label: "Inicio en seguridad industrial",
        icon: FaHelmetSafety,
    },
    {
        value: "ISO 9001:2015",
        label: "Sistema de gestión de calidad",
        icon: FaShieldHalved,
    },
    {
        value: "100%",
        label: "Empresa mexicana",
        icon: FaFlag,
    },
];

export interface Milestone {
    year: string;
    category: string;
    body: string;
    emphasis?: string;
    norms?: readonly string[];
    highlight?: boolean;
}

export const milestones: readonly Milestone[] = [
    {
        year: "1999",
        category: "Origen",
        body: "El 8 de marzo de 1999 inicia actividades PLÁSTICOS DEL GOLFO SUR S.A. DE C.V. en Coatzacoalcos, Ver., dedicada a la transformación por inyección de plásticos; su primer proceso fue la fabricación de palillos con hilo dental integrado.",
        emphasis: "PLÁSTICOS DEL GOLFO SUR S.A. DE C.V.",
    },
    {
        year: "2003",
        category: "Expansión",
        body: "Incursionamos en el área de seguridad personal, fabricando dos líneas específicas: cascos y lentes de seguridad en varios modelos. Producidos bajo los más altos estándares de calidad en cumplimiento con las Normas: ",
        norms: ["NOM-115-STPS-1994", "NMX-S-055-SCF1-2002", "ANSI/ISEA Z891-199"],
    },
    {
        year: "2009",
        category: "Producción",
        body: "Implementamos una serie de equipos de producción de primera calidad para lograr ahorros energéticos substanciales y una mejor operación de inyección.",
    },
    {
        year: "2014-2020",
        category: "Certificación",
        body: "Certificación de procesos de nuestros cascos de seguridad industrial bajo diversas normas mexicanas e internacionales.",
    },
    {
        year: "2017",
        category: "Liderazgo",
        body: "Plásticos obtiene la presidencia del subcomité de equipos de protección a la cabeza del comité técnico de normalización nacional para productos de protección y seguridad.",
    },
    {
        year: "2018",
        category: "Calidad",
        body: "Se obtiene la certificación ISO 9001:2015, alcance que comprende las actividades de: fabricación de cascos de protección personal, lentes, barboquejos, actividades de ensamble e inyección.",
        emphasis: "ISO 9001:2015",
        highlight: true,
    },
    {
        year: "2021",
        category: "Certificación",
        body: 'Plásticos del Golfo Sur obtiene el certificado ANSI/ISEA Z89.1-2014 (R2019) para el casco Plagosur C en ajuste de matraca tipo I, Forma II en clase "E".',
        emphasis: "ANSI/ISEA Z89.1-2014 (R2019)",
        highlight: true,
    },
];

export interface ServicePillar {
    title: string;
    intro: string;
    items: readonly string[];
    icon: IconType;
    stat?: {
        value: string;
        label: string;
    };
}

export const servicePillars: readonly ServicePillar[] = [
    {
        title: "Maquila de inyección",
        intro: "Experiencia, equipo y maquinaria para transformar termoplásticos y resinas de ingeniería.",
        items: [
            "Servicio de maquila de inyección en plásticos.",
            "Procesamiento de materiales termoplásticos y resinas de ingeniería.",
        ],
        icon: FaIndustry,
    },
    {
        title: "Capacidad instalada",
        intro: "Maquinaria y equipo periférico para acompañar tu producción.",
        items: [
            "Máquinas de inyección de 35 a 320 toneladas de cierre.",
            "Equipo periférico para proceso y control: deshidratadores, cargadores de material, termorreguladores y enfriamiento.",
        ],
        icon: FaGears,
        stat: {
            value: "35–320 t",
            label: "Capacidad de cierre",
        },
    },
    {
        title: "Calidad e innovación",
        intro: "Productos marca IGA con respaldo de calidad y mejora continua.",
        items: [
            "Garantía de calidad en los productos marca IGA.",
            "Productos con código de barras en etiquetas.",
            "Innovación constante en la imagen y empaque de productos.",
        ],
        icon: FaAward,
        stat: {
            value: "ISO 9001:2015",
            label: "Gestión de calidad",
        },
    },
    {
        title: "Logística y atención",
        intro: "Surtimiento confiable y un equipo dedicado a tu operación.",
        items: [
            "Tiempos de entrega confiables.",
            "Logística de surtimiento de acuerdo a tus necesidades.",
            "Precios accesibles y competitivos.",
            "Personal operativo en constante capacitación y altamente calificado.",
            "Equipo de ventas corporativo dedicado a tu atención.",
        ],
        icon: FaTruckFast,
    },
];

export interface SampleVideo {
    videoUrl: string;
    title: string;
}

export const sampleVideos: readonly SampleVideo[] = [
    {
        videoUrl:
            "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1943991622832390%2F&show_text=false&width=380&t=0",
        title: "Fabricamos cascos certificados",
    },
    {
        videoUrl:
            "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1144234144137329%2F&show_text=false&width=380&t=0",
        title: "¿Tu casco realmente te protege?",
    },
    {
        videoUrl:
            "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2003782983796640%2F&show_text=false&width=380&t=0",
        title: "Cascos certificados bajo la NOM-115-STPS-2009",
    },
    {
        videoUrl:
            "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2FCascos.Iga%2Fvideos%2F1072011298391393%2F&show_text=false&width=380&t=0",
        title: "Cascos IGA en la Expoferre 2025",
    },
    {
        videoUrl:
            "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1226019325980440%2F&show_text=false&width=267&t=0",
        title: "Banda de sudor para cascos",
    },
    {
        videoUrl:
            "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1369548547637737%2F&show_text=false&width=267&t=0",
        title: "Cada jornada debe terminar con un abrazo",
    },
    {
        videoUrl:
            "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1245484200499156%2F&show_text=false&width=267&t=0",
        title: "Conoce más sobre nuestros cascos",
    },
];

export interface GalleryImage {
    url: string;
    alt: string;
}

export const expoGallery: readonly GalleryImage[] = [
    IMG1,
    IMG2,
    IMG3,
    IMG4,
    IMG5,
    IMG6,
    IMG7,
    IMG8,
].map((url, index) => ({
    url,
    alt: `Participación de IGA en exposición (${index + 1})`,
}));

export interface InstitutionalLogo {
    url: string;
    alt: string;
}

export const institutionalLogos: readonly InstitutionalLogo[] = [
    { url: CfeLogo, alt: "CFE" },
    { url: PemexLogo, alt: "Pemex" },
    { url: ComprasMxLogo, alt: "Compras MX" },
];

export interface AboutSectionLink {
    id: string;
    label: string;
}

export const aboutSections: readonly AboutSectionLink[] = [
    { id: "principios", label: "Principios" },
    { id: "historia", label: "Historia" },
    { id: "servicios", label: "Servicios" },
    { id: "marca", label: "Marca" },
    { id: "ubicacion", label: "Ubicación" },
];

/** Datos de contacto tomados de Contact.tsx para no duplicar la fuente visual. */
export const contactDetails = {
    phoneDisplay: "+52 921 196 3246",
    phoneHref: "tel:+529211963246",
    email: "atencionaclientes@igaproductos.com",
    emailHref: "mailto:atencionaclientes@igaproductos.com",
} as const;

export const MAPS_EMBED_URL =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3792.2144464596627!2d-94.45448402407892!3d18.10788558164854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85e98343453e5afd%3A0x22e09f3a6b82a914!2sIga%20Productos!5e0!3m2!1ses-419!2smx!4v1787605846475!5m2!1ses-419!2smx";

export const MAPS_DIRECTIONS_URL =
    "https://www.google.com/maps/dir/?api=1&destination=18.10788558164854,-94.45448402407892";
