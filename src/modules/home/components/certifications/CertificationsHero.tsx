import { Link } from "react-router-dom";
import { FaIndustry } from "react-icons/fa6";
import { HiShieldCheck } from "react-icons/hi2";
import { MdKeyboardArrowRight } from "react-icons/md";
import { PiCertificateBold } from "react-icons/pi";
import ComplianceSeal from "./ComplianceSeal";

const heroPills = [
    { label: "NOM-115-STPS-2009", icon: PiCertificateBold },
    { label: "ISO 9001:2015", icon: HiShieldCheck },
    { label: "ANCE · NYCE · ICS", icon: FaIndustry },
];

const CertificationsHero = () => (
    <section className="cert-hero relative w-full overflow-hidden bg-blue-950 animate-blurred-fade-in">
        <div className="cert-hero__grid" aria-hidden="true" />
        <div className="cert-hero__glow cert-hero__glow--left" aria-hidden="true" />
        <div className="cert-hero__glow cert-hero__glow--right" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-10 lg:px-16 py-8 sm:py-10 lg:py-12">
            <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10">
                <div className="min-w-0">
                    <div className="animate-fade-in-up animate-delay-100 mb-3 flex items-center gap-3">
                        <span className="h-0.5 w-10 rounded-full bg-primary" aria-hidden="true" />
                        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-200/80 sm:text-[13px]">
                            Plásticos del Golfo-Sur, S.A. de C.V.
                        </span>
                    </div>

                    <h1 className="animate-fade-in-up animate-delay-200 font-staatliches text-5xl leading-[0.95] tracking-wide text-white drop-shadow-lg sm:text-6xl lg:text-7xl">
                        Cumplimientos Normativos
                    </h1>

                    <p className="animate-fade-in-up animate-delay-300 mt-4 border-l-2 border-amber-400 pl-3 text-lg font-medium leading-snug text-blue-100 sm:text-xl">
                        Protegemos el capital intelectual de las empresas
                    </p>

                    <div className="animate-fade-in-up animate-delay-300 mt-3 max-w-xl space-y-3 text-[15px] leading-7 text-blue-100/90 sm:text-base">
                        <p>
                            Empresa 100% mexicana certificada bajo la norma ISO
                            9001:2015, especializada en la producción,
                            comercialización y distribución de lentes, barboquejos
                            y cascos de seguridad industrial.
                        </p>
                        <p>
                            Nuestros cascos cuentan con certificación de producto
                            NOM-115-STPS-2009 emitida por ANCE y NYCE, además de
                            pruebas de laboratorio acreditado bajo la norma
                            ANSI/ISEA Z89.1-2014 (R2019).
                        </p>
                    </div>

                    <div className="animate-fade-in-up animate-delay-400 mt-5 flex flex-wrap gap-2">
                        {heroPills.map(({ label, icon: Icon }) => (
                            <span
                                key={label}
                                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3.5 py-2 text-[13px] font-semibold text-white backdrop-blur-sm"
                            >
                                <Icon className="text-base" aria-hidden="true" />
                                {label}
                            </span>
                        ))}
                    </div>

                    <div className="animate-fade-in-up animate-delay-400 mt-6 flex flex-col gap-3 sm:flex-row">
                        <a
                            href="#certificados"
                            className="btn btn-primary btn-md gap-2 rounded-xl sm:btn-lg"
                        >
                            Ver certificados
                            <MdKeyboardArrowRight className="rotate-90 text-xl" />
                        </a>
                        <Link
                            to="/contacto"
                            className="btn btn-md gap-2 rounded-xl border border-white/25 bg-transparent text-white hover:border-white/40 hover:bg-white/10 sm:btn-lg"
                        >
                            Hablar con un asesor
                        </Link>
                    </div>
                </div>

                <div className="mx-auto w-full max-w-[260px] sm:max-w-sm lg:max-w-md">
                    <ComplianceSeal animated />
                </div>
            </div>
        </div>
    </section>
);

export default CertificationsHero;
