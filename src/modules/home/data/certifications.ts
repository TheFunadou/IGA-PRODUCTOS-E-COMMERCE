import CertAnceMatracaImg from "../../../assets/certs/certificacion-coraza-y-plagosur-am-clase-e.png";
import CertAnceIntervaloImg from "../../../assets/certs/certificacion-plagosur-c-coraza-a-i-clase-e.jpg";
import CertAnsiIcsImg from "../../../assets/certs/test-report-plagosur-am.jpg";
import CertNycePlagosurGImg from "../../../assets/certs/plagosur-g-coraza-a-nom-115-stps-2009.webp";
import CertAnceMatracaPdf from "../../../assets/certs/igaproductos-certificado-ance.pdf";
import CertAnceIntervaloPdf from "../../../assets/certs/certificacion-plagosur-c-coraza-a-i-clase-e.pdf";
import CertAnsiIcsPdf from "../../../assets/certs/test-report-plagosur-am.pdf";

export type NormKey = "nom115" | "nmx055" | "cfe" | "pemex" | "ansi" | "iso9001";
export type NormGroup = "nacional" | "internacional";

export interface Norm {
    id: NormKey;
    code: string;
    title: string;
    category: string;
    group: NormGroup;
    description: string;
    /** Productos documentados en el expediente; solo se muestran cuando hay evidencia. */
    products?: string[];
    /** Organismo emisor o laboratorio que respalda la norma. */
    issuer?: string;
}

export interface Certificate {
    id: string;
    organism: string;
    normId: NormKey;
    normCode: string;
    product: string;
    image: string;
    href: string;
    alt: string;
}

export const NORM_GROUP_LABELS: Record<NormGroup, string> = {
    nacional: "Nacionales",
    internacional: "Internacionales",
};

export const norms: Norm[] = [
    {
        id: "nom115",
        code: "NOM-115-STPS-2009",
        title: "NOM-115-STPS-2009",
        category: "Norma Oficial Mexicana",
        group: "nacional",
        description:
            "La norma oficial mexicana establece los requisitos mínimos que deberán cumplir los cascos de protección que se comercializan en territorio nacional.",
        products: ["Cascos Iga Coraza A", "Plagosur C", "Plagosur G"],
        issuer: "ANCE · NYCE",
    },
    {
        id: "nmx055",
        code: "NMX-S-055-SCFI-2002",
        title: "NMX-S-055-SCFI-2002",
        category: "Norma Mexicana",
        group: "nacional",
        description:
            "La norma mexicana establece los requisitos mínimos y los métodos de prueba que deben cumplir, de acuerdo a su clasificación, los cascos de protección industrial que se utilizan en los centros de trabajo.",
    },
    {
        id: "cfe",
        code: "CFE: 8H 342-02",
        title: "CFE: 8H 342-02",
        category: "Comisión Federal de Electricidad",
        group: "nacional",
        description:
            "Establece las características técnicas que deben cumplir los cascos de protección contra impactos y de manera limitada contra descargas eléctricas.",
    },
    {
        id: "pemex",
        code: "PEMEX-EST-SS-058-2018",
        title: "PEMEX-EST-SS-058-2018",
        category: "Petróleos Mexicanos",
        group: "nacional",
        description:
            "El Estándar Técnico establece los requisitos técnicos que deben cumplir los cascos de protección para la cabeza de uso industrial; así como los requisitos documentales y la hoja de especificaciones respectiva.",
    },
    {
        id: "ansi",
        code: "ANSI/ISEA Z89.1-2014",
        title: "ANSI/ISEA Z89.1-2014 (R2019)",
        category: "Norma Internacional",
        group: "internacional",
        description:
            "Esta norma establece los requisitos mínimos de rendimiento para cascos protectores que reducen las fuerzas de impacto y la penetración y que puedan proporcionar protección contra descargas eléctricas (no para arco eléctrico).",
        products: ["Cascos Iga Plagosur C"],
        issuer: "ICS Laboratories",
    },
    {
        id: "iso9001",
        code: "ISO 9001:2015",
        title: "ISO 9001:2015",
        category: "Sistema de Gestión de Calidad",
        group: "internacional",
        description:
            "Es el estándar internacional de carácter certificable que regula los Sistemas de Gestión de la Calidad, garantizando la satisfacción del cliente y la mejora continua.",
    },
];

export const certificates: Certificate[] = [
    {
        id: "ance-matraca",
        organism: "ANCE",
        normId: "nom115",
        normCode: "NOM-115-STPS-2009",
        product: "Coraza A y Plagosur C · Ajuste de matraca",
        image: CertAnceMatracaImg,
        href: CertAnceMatracaPdf,
        alt: "Certificado ANCE NOM-115-STPS-2009 para cascos Iga Coraza A y Plagosur C de ajuste de matraca",
    },
    {
        id: "ance-intervalo",
        organism: "ANCE",
        normId: "nom115",
        normCode: "NOM-115-STPS-2009",
        product: "Coraza A y Plagosur C · Ajuste de intervalo",
        image: CertAnceIntervaloImg,
        href: CertAnceIntervaloPdf,
        alt: "Certificado ANCE NOM-115-STPS-2009 para cascos Iga Coraza A y Plagosur C de ajuste de intervalo",
    },
    {
        id: "ansi-ics",
        organism: "ICS",
        normId: "ansi",
        normCode: "ANSI/ISEA Z89.1-2014 (R2019)",
        product: "Plagosur C · Ensayo de laboratorio",
        image: CertAnsiIcsImg,
        href: CertAnsiIcsPdf,
        alt: "Reporte de ensayo de ICS Laboratories bajo la norma ANSI/ISEA Z89.1-2014 para casco Iga Plagosur C",
    },
    {
        id: "nyce-plagosur-g",
        organism: "NYCE",
        normId: "nom115",
        normCode: "NOM-115-STPS-2009",
        product: "Plagosur G Coraza A · Ajuste de matraca",
        image: CertNycePlagosurGImg,
        href: "https://drive.google.com/file/d/1Cs-M_5MmkewixNsKeiaf0ECanN1CHP5l/view",
        alt: "Certificado NYCE NOM-115-STPS-2009 para casco Iga Plagosur G Coraza A de ajuste de matraca",
    },
];

export const NORM_COUNT = norms.length;
export const CERTIFICATE_COUNT = certificates.length;
