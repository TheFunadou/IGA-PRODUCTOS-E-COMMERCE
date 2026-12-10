import { useState } from "react";
import type { ReactNode } from "react";
import clsx from "clsx";
import { Link } from "react-router-dom";
import { BiSolidCertification } from "react-icons/bi";
import { FaCircleCheck } from "react-icons/fa6";
import { HiShieldCheck } from "react-icons/hi2";
import { IoDocumentText } from "react-icons/io5";
import { MdEmail, MdKeyboardArrowRight } from "react-icons/md";
import CertificationsHero from "../components/certifications/CertificationsHero";
import CertificateCard from "../components/certifications/CertificateCard";
import CertSectionHeading from "../components/certifications/CertSectionHeading";
import ComplianceSeal from "../components/certifications/ComplianceSeal";
import NormExplorer from "../components/certifications/NormExplorer";
import {
    CERTIFICATE_COUNT,
    certificates,
    NORM_COUNT,
    norms,
    type NormKey,
} from "../data/certifications";
import { StampBadge } from "./shared";

const isoFacts = [
    "Fabricación por inyección y extrusión soplo",
    "Mejora continua de los procesos",
    "Satisfacción del cliente",
];

/** Sección con padding vertical compacto: el aire lo aportan los elementos, no los huecos. */
const PageSection = ({
    id,
    tinted = false,
    children,
}: {
    id?: string;
    tinted?: boolean;
    children: ReactNode;
}) => (
    <section
        id={id}
        className={clsx(
            "scroll-mt-24 py-6 sm:py-8",
            tinted && "border-y border-base-200/60 bg-base-200/25"
        )}
    >
        {children}
    </section>
);

const Certifications = () => {
    document.title = "Iga Productos | Cumplimientos Normativos";
    const [activeNorm, setActiveNorm] = useState<NormKey>("nom115");

    return (
        <>
            <CertificationsHero />

            <div className="animate-fade-in-up flex flex-col px-3 pb-5 sm:px-5 sm:pb-7 lg:px-8">
                <nav
                    aria-label="Índice de normas"
                    className="relative z-20 -mt-6 flex items-center gap-3 overflow-x-auto rounded-2xl border border-base-200 bg-base-100 px-4 py-3 shadow-lg"
                >
                    <span className="shrink-0 font-mono text-xs font-bold uppercase tracking-[0.18em] text-base-content/50">
                        Expediente
                    </span>
                    <span className="h-4 w-px shrink-0 bg-base-200" aria-hidden="true" />
                    <div className="flex items-center gap-2">
                        {norms.map((norm) => {
                            const selected = norm.id === activeNorm;

                            return (
                                <a
                                    key={norm.id}
                                    href="#normas"
                                    onClick={() => {
                                        setActiveNorm(norm.id);
                                        document
                                            .getElementById("normas")
                                            ?.scrollIntoView({ behavior: "smooth", block: "start" });
                                    }}
                                    aria-current={selected ? "true" : undefined}
                                    className={clsx(
                                        "shrink-0 rounded-full border px-3 py-1.5 font-mono text-xs font-semibold transition-colors sm:text-[13px]",
                                        selected
                                            ? "border-primary/50 bg-primary/10 text-primary"
                                            : "border-base-200 text-base-content/60 hover:border-primary/40 hover:text-primary"
                                    )}
                                >
                                    {norm.code}
                                </a>
                            );
                        })}
                    </div>
                    <span className="ml-auto hidden shrink-0 font-mono text-[11px] uppercase tracking-widest text-base-content/45 sm:block sm:text-xs">
                        {NORM_COUNT} normas · {CERTIFICATE_COUNT} certificados
                    </span>
                </nav>

                <PageSection id="normas">
                    <CertSectionHeading
                        title="Las normas que respaldan cada casco"
                        subtitle="Selecciona una norma para conocer qué establece y qué productos cubre"
                        icon={BiSolidCertification}
                    />
                    <NormExplorer activeId={activeNorm} onChange={setActiveNorm} />
                </PageSection>

                <PageSection tinted id="certificados">
                    <CertSectionHeading
                        title="Certificados oficiales"
                        subtitle="Documentos emitidos por ANCE, NYCE e ICS Laboratories · se abren en una pestaña nueva"
                        icon={IoDocumentText}
                    />
                    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                        {certificates.map((certificate) => (
                            <CertificateCard
                                key={certificate.id}
                                certificate={certificate}
                            />
                        ))}
                    </div>
                </PageSection>

                <PageSection>
                    <CertSectionHeading
                        title="Empresa certificada"
                        subtitle="Calidad de proceso, además de producto"
                        icon={HiShieldCheck}
                    />
                    <div className="relative overflow-hidden rounded-3xl bg-blue-950 px-6 py-6 shadow-md sm:px-10 sm:py-8">
                        <div className="relative flex flex-col items-center gap-6 lg:flex-row lg:gap-10">
                            <ComplianceSeal animated className="w-28 shrink-0 sm:w-32" />
                            <div className="min-w-0 flex-1 text-center lg:text-left">
                                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-300/90">
                                    ISO 9001:2015
                                </p>
                                <p className="mt-1 text-2xl font-black leading-tight text-white sm:text-3xl">
                                    Sistema de Gestión de Calidad certificado
                                </p>
                                <p className="mx-auto mt-2 max-w-xl text-[15px] text-white/75 sm:text-base lg:mx-0">
                                    Protegemos el capital intelectual de las empresas con calidad certificada
                                </p>
                            </div>
                            <ul className="grid w-full gap-2.5 text-left sm:grid-cols-3 lg:w-auto lg:grid-cols-1">
                                {isoFacts.map((fact) => (
                                    <li
                                        key={fact}
                                        className="flex items-center gap-2 text-sm text-white/80 sm:text-[15px]"
                                    >
                                        <FaCircleCheck
                                            className="shrink-0 text-amber-300"
                                            aria-hidden="true"
                                        />
                                        {fact}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </PageSection>

                <PageSection tinted>
                    <div className="relative overflow-hidden rounded-3xl bg-blue-950 px-6 py-7 shadow-md sm:px-12 sm:py-8">
                        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
                            <div className="flex min-w-0 items-center gap-5">
                                <StampBadge icon={IoDocumentText} className="text-white" />
                                <div className="min-w-0">
                                    <p className="text-xl font-black leading-snug text-white sm:text-2xl">
                                        ¿Preparas una licitación?
                                    </p>
                                    <p className="mt-1.5 max-w-xl text-[15px] text-white/75 sm:text-base">
                                        Reúne en un solo expediente los certificados
                                        NOM-115-STPS-2009, la prueba ANSI/ISEA
                                        Z89.1-2014 (R2019) y la certificación ISO
                                        9001:2015.
                                    </p>
                                </div>
                            </div>
                            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
                                <a
                                    href="#certificados"
                                    className="btn btn-primary btn-md gap-2 rounded-xl sm:btn-lg"
                                >
                                    Descargar certificados
                                    <MdKeyboardArrowRight className="rotate-90 text-xl" />
                                </a>
                                <Link
                                    to="/contacto"
                                    className="btn btn-md gap-2 rounded-xl border-0 bg-white text-blue-950 hover:bg-blue-100 sm:btn-lg"
                                >
                                    <MdEmail className="text-lg" />
                                    Contactar a ventas
                                </Link>
                            </div>
                        </div>
                    </div>
                </PageSection>
            </div>
        </>
    );
};

export default Certifications;
