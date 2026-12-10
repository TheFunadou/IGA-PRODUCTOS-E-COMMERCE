import { Link } from "react-router-dom";
import {
    FaArrowDown,
    FaCalendarDays,
    FaFlag,
    FaMapLocationDot,
    FaShieldHalved,
} from "react-icons/fa6";
import { HeroPill } from "../../design/shared";
import AboutSeal from "./AboutSeal";

const AboutHero = () => (
    <section className="about-hero relative w-full overflow-hidden bg-blue-950 animate-blurred-fade-in">
        <div className="about-hero__grid" aria-hidden="true" />
        <div className="about-hero__glow about-hero__glow--left" aria-hidden="true" />
        <div className="about-hero__glow about-hero__glow--right" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-8 sm:px-10 sm:py-14 lg:px-16 lg:py-20">
            <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
                <div className="min-w-0">
                    <div className="animate-fade-in-up animate-delay-100 mb-4 flex items-center gap-3">
                        <span className="h-0.5 w-10 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-200/80 sm:text-xs sm:tracking-[0.25em]">
                            Plásticos del Golfo-Sur
                            <span className="hidden sm:inline">, S.A. de C.V.</span>
                        </span>
                    </div>

                    <h1 className="animate-fade-in-up animate-delay-200 font-staatliches text-5xl leading-[0.95] tracking-wide text-white drop-shadow-lg sm:text-6xl lg:text-7xl">
                        Acerca de IGA
                    </h1>

                    <p className="animate-fade-in-up animate-delay-300 mt-4 max-w-xl text-[15px] leading-7 text-blue-100/90 sm:mt-5 sm:text-base">
                        Empresa 100% mexicana certificada bajo la norma ISO
                        9001:2015. Desde 1999 fabricamos lentes, barboquejos y
                        cascos de seguridad industrial en Coatzacoalcos,
                        Veracruz.
                    </p>

                    <div className="animate-fade-in-up animate-delay-400 mt-5 flex flex-wrap gap-2 sm:mt-6">
                        <HeroPill icon={<FaCalendarDays className="text-sm" />}>
                            Desde 1999
                        </HeroPill>
                        <HeroPill
                            icon={<FaShieldHalved className="text-sm text-primary" />}
                        >
                            ISO 9001:2015
                        </HeroPill>
                        <HeroPill icon={<FaMapLocationDot className="text-sm" />}>
                            Coatzacoalcos, Ver.
                        </HeroPill>
                        <HeroPill icon={<FaFlag className="text-sm" />}>
                            100% mexicana
                        </HeroPill>
                    </div>

                    <div className="animate-fade-in-up animate-delay-400 mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row">
                        <a
                            href="#historia"
                            className="btn btn-primary btn-md gap-2 rounded-xl sm:btn-lg"
                        >
                            Conoce nuestra historia
                            <FaArrowDown className="text-sm" aria-hidden="true" />
                        </a>
                        <Link
                            to="/contacto"
                            className="btn btn-md gap-2 rounded-xl border border-white/25 bg-transparent text-white hover:border-white/40 hover:bg-white/10 sm:btn-lg"
                        >
                            Hablemos de tu proyecto
                        </Link>
                    </div>
                </div>

                <div className="mx-auto w-full max-w-[200px] sm:max-w-[280px] lg:max-w-[360px]">
                    <AboutSeal />
                </div>
            </div>
        </div>
    </section>
);

export default AboutHero;
