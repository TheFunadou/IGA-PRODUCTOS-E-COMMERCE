import type { CSSProperties } from "react";
import { HiGlobeAlt } from "react-icons/hi2";
import { IoLocationSharp } from "react-icons/io5";
import { FaIndustry } from "react-icons/fa6";
import { HeroPill } from "../../design/shared";
import worldGlobe from "../../../../assets/coverage/world-globe.svg";

/** Hero de la página única "Cobertura y Distribuidores".
 *  El SVG del globo se usa como máscara para heredar la paleta del tema. */
const CoverageHero = () => {
    const globeStyle = {
        "--mx-globe-url": `url("${worldGlobe}")`,
    } as CSSProperties;

    return (
        <section className="coverage-hero relative w-full overflow-hidden bg-blue-950 animate-blurred-fade-in">
            <div className="coverage-hero__grid" aria-hidden="true" />
            <div className="coverage-hero__glow coverage-hero__glow--left" aria-hidden="true" />
            <div className="coverage-hero__glow coverage-hero__glow--right" aria-hidden="true" />

            <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-10 lg:px-16 py-12 sm:py-16 lg:py-20">
                <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
                    <div className="min-w-0">
                        <div className="animate-fade-in-up animate-delay-100 flex items-center gap-3 mb-4">
                            <span className="w-10 h-0.5 rounded-full bg-primary" aria-hidden="true" />
                            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-200/80">
                                Iga Productos
                            </span>
                        </div>

                        <h1 className="animate-fade-in-up animate-delay-200 font-staatliches text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-wide text-white drop-shadow-lg">
                            Cobertura y Distribuidores
                        </h1>

                        <div className="animate-fade-in-up animate-delay-300 mt-6 max-w-xl space-y-4 text-sm sm:text-base leading-7 text-blue-100/90">
                            <p>
                                Plásticos del Golfo-Sur, S.A. de C.V. es una empresa
                                100% mexicana, certificada bajo la norma ISO
                                9001:2015; especializada en la producción,
                                comercialización y distribución de lentes,
                                barboquejos y cascos de seguridad industrial.
                            </p>
                            <p>
                                Contamos con presencia nacional e internacional,
                                llegando a distribuidores y clientes en toda la
                                república y más allá de nuestras fronteras.
                            </p>
                        </div>

                        <div className="animate-fade-in-up animate-delay-400 mt-7 flex flex-wrap gap-2">
                            <HeroPill icon={<IoLocationSharp className="text-sm" />}>
                                Cobertura nacional
                            </HeroPill>
                            <HeroPill icon={<HiGlobeAlt className="text-sm text-primary" />}>
                                Presencia internacional
                            </HeroPill>
                            <HeroPill icon={<FaIndustry className="text-sm" />}>
                                ISO 9001:2015
                            </HeroPill>
                        </div>
                    </div>

                    <div
                        className="coverage-hero__visual relative mx-auto aspect-square w-full max-w-lg"
                        style={globeStyle}
                        aria-hidden="true"
                    >
                        <span className="coverage-hero__orbit" />
                        <span className="coverage-hero__globe coverage-hero__globe--halo animate-pulsing" />
                        <span className="coverage-hero__globe animate-float" />
                        <span className="coverage-hero__pin coverage-hero__pin--mx">
                            <span className="marker-ping coverage-hero__ping" />
                        </span>
                        <span className="coverage-hero__pin coverage-hero__pin--us">
                            <span className="marker-ping coverage-hero__ping" />
                        </span>
                        <span className="coverage-hero__tag">México</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CoverageHero;
