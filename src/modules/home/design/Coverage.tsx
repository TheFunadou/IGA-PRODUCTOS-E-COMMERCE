import { useState } from "react";
import { MdEmail, MdOpenInNew } from "react-icons/md";
import { HiGlobeAlt } from "react-icons/hi2";
import { IoLocationSharp } from "react-icons/io5";
import { FaHandshake, FaShieldHalved } from "react-icons/fa6";
import { HomeSection, SectionHeading, StampBadge } from "./shared";
import CoverageHero from "../components/coverage/CoverageHero";
import CoverageMapExplorer from "../components/coverage/CoverageMapExplorer";
import CoverageLegend from "../components/coverage/CoverageLegend";
import CoverageTrustBadges from "../components/coverage/CoverageTrustBadges";
import PartnersCarousel from "../components/PartnersCarousel";
import { STATES_WITH_DISTRIBUTORS, TOTAL_COVERED_STATES } from "../data/coverageZones";

const DISTRIBUTORS_EMAIL = "atencionacliente@igaproductos.com";

const presenceBadges = [
    {
        label: "Presencia física",
        detail: `${STATES_WITH_DISTRIBUTORS} estados con sucursal`,
        icon: IoLocationSharp,
    },
    { label: "Proyección internacional", detail: "Más allá de México", icon: HiGlobeAlt },
    { label: "Calidad certificada", detail: "ISO 9001:2015", icon: FaShieldHalved },
    { label: "Red de distribuidores", detail: "Alianzas de confianza", icon: FaHandshake },
];

// Clases literales: Tailwind no detecta delays construidos por interpolación.
const badgeDelays = [
    "animate-delay-100",
    "animate-delay-200",
    "animate-delay-300",
    "animate-delay-400",
];

const Coverage = () => {
    document.title = "Iga Productos | Cobertura y Distribuidores";
    const [activeZoneId, setActiveZoneId] = useState<string | null>(null);

    return (
        <>
            <CoverageHero />

            <div className="px-3 sm:px-5 lg:px-8 pb-16 sm:pb-24 animate-fade-in-up flex flex-col">
                <HomeSection>
                    <SectionHeading
                        title="Nuestra presencia"
                        subtitle={`Sucursales y cobertura de nuestra red de distribución en ${STATES_WITH_DISTRIBUTORS} estados`}
                        icon={HiGlobeAlt}
                    />
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                        {presenceBadges.map(({ label, detail, icon: Icon }, index) => (
                            <div
                                key={label}
                                className={`animate-fade-in-up ${badgeDelays[index]} flex flex-col items-center gap-2 rounded-2xl border border-base-200 bg-base-100 px-3 py-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-md`}
                            >
                                <span className="grid size-11 place-items-center rounded-full border border-dashed border-primary/40 bg-primary/10 text-primary">
                                    <Icon className="text-xl" aria-hidden="true" />
                                </span>
                                <p className="font-staatliches text-lg sm:text-xl leading-tight text-base-content">
                                    {label}
                                </p>
                                <p className="text-xs text-base-content/55">{detail}</p>
                            </div>
                        ))}
                    </div>
                </HomeSection>

                <HomeSection tinted>
                    <SectionHeading
                        title="Cobertura Nacional"
                        subtitle="Consulta por estado las sucursales y la cobertura de nuestra red de distribución"
                        icon={IoLocationSharp}
                    />
                    <div className="w-full rounded-2xl shadow-sm border border-base-200 bg-base-100 p-2 sm:p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2 px-1">
                            <p className="flex items-center gap-2 text-xs sm:text-sm text-base-content/60">
                                <IoLocationSharp className="text-primary shrink-0" aria-hidden="true" />
                                Selecciona un estado del mapa para ver sus distribuidores y su cobertura
                            </p>
                            <p className="text-[10px] font-semibold uppercase tracking-widest text-base-content/45">
                                {TOTAL_COVERED_STATES} estados en el mapa · 8 zonas
                            </p>
                        </div>
                        <CoverageMapExplorer
                            activeZoneId={activeZoneId}
                            onActiveZoneChange={setActiveZoneId}
                        />
                        <p className="mt-3 px-1 text-[11px] leading-relaxed text-base-content/50">
                            <span className="font-semibold text-base-content/70">Sucursal:</span> atención
                            física ·{" "}
                            <span className="font-semibold text-base-content/70">Cobertura:</span>{" "}
                            municipios atendidos sin sucursal confirmada
                        </p>
                        <p className="mt-1 px-1 text-[11px] leading-relaxed text-base-content/40">
                            La información de sucursales y cobertura puede cambiar; confirma
                            disponibilidad con cada distribuidor.
                        </p>
                        <CoverageLegend
                            activeZoneId={activeZoneId}
                            onSelectZone={setActiveZoneId}
                        />
                        <CoverageTrustBadges />
                    </div>

                    <div className="mt-8 bg-blue-950 rounded-3xl px-6 sm:px-10 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-md">
                        <div className="flex items-center gap-5 min-w-0">
                            <StampBadge icon={FaHandshake} className="text-white" />
                            <div className="min-w-0">
                                <p className="font-black text-lg sm:text-xl text-white leading-snug">
                                    ¿Quieres ser distribuidor?
                                </p>
                                <p className="text-white/70 text-sm sm:text-base mt-0.5">
                                    Expande tu negocio con nuestros productos
                                    certificados. Contáctanos y únete a nuestra red.
                                </p>
                            </div>
                        </div>
                        <a
                            href="/contacto"
                            className="btn btn-primary btn-lg w-full sm:w-auto shrink-0 rounded-xl gap-2"
                        >
                            <MdOpenInNew className="text-lg" />
                            Contáctanos
                        </a>
                    </div>
                </HomeSection>

                <HomeSection>
                    <SectionHeading
                        title="Nuestra red de socios"
                        subtitle={`Conoce a los distribuidores que acercan nuestros productos a ${STATES_WITH_DISTRIBUTORS} estados`}
                        icon={FaHandshake}
                    />
                    <div className="animate-fade-in-up rounded-2xl border border-base-200 bg-base-100 px-3 sm:px-6 py-6 sm:py-8">
                        <PartnersCarousel />
                    </div>
                </HomeSection>

                <HomeSection tinted>
                    <div className="bg-blue-950 rounded-3xl px-6 sm:px-12 py-10 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-md">
                        <div className="flex items-center gap-5 min-w-0">
                            <StampBadge icon={MdEmail} className="text-white" />
                            <div className="min-w-0">
                                <p className="font-black text-xl sm:text-2xl text-white leading-snug">
                                    Contáctanos
                                </p>
                                <p className="text-white/70 text-sm sm:text-base mt-1 max-w-md">
                                    Escríbenos para unirte a la red de distribuidores
                                    autorizados de Iga Productos.
                                </p>
                                <p className="text-blue-100 font-semibold text-sm sm:text-base break-all mt-2">
                                    {DISTRIBUTORS_EMAIL}
                                </p>
                            </div>
                        </div>
                        <a
                            href={`mailto:${DISTRIBUTORS_EMAIL}`}
                            className="btn btn-lg w-full sm:w-auto shrink-0 rounded-xl border-0 bg-white text-blue-950 hover:bg-blue-100 gap-2"
                        >
                            <MdEmail className="text-lg" />
                            Enviar correo
                        </a>
                    </div>
                </HomeSection>
            </div>
        </>
    );
};

export default Coverage;
