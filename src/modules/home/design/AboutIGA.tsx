import { useEffect } from "react";
import { FaAward, FaLandmark } from "react-icons/fa6";
import { MdPrecisionManufacturing } from "react-icons/md";
import { IoLocationSharp } from "react-icons/io5";
import { SectionHeading } from "./shared";
import AboutHero from "../components/about/AboutHero";
import AboutIndex from "../components/about/AboutIndex";
import AboutSection from "../components/about/AboutSection";
import PrinciplesExplorer from "../components/about/PrinciplesExplorer";
import HistoryTimeline from "../components/about/HistoryTimeline";
import ServicesGrid from "../components/about/ServicesGrid";
import BrandMedia from "../components/about/BrandMedia";
import FindUs from "../components/about/FindUs";
import AboutCTA from "../components/about/AboutCTA";

const AboutIGA = () => {
    useEffect(() => {
        document.title = "Iga Productos | Acerca de IGA";
    }, []);

    return (
        <>
            <AboutHero />

            <div className="animate-fade-in-up flex flex-col px-3 pb-10 sm:px-5 sm:pb-14 lg:px-8">
                <AboutIndex />

                <AboutSection id="principios">
                    <SectionHeading
                        title="Nuestros Principios"
                        subtitle="Misión, visión, política de calidad y valores"
                        icon={FaAward}
                    />
                    <PrinciplesExplorer />
                </AboutSection>

                <AboutSection id="historia" tinted>
                    <SectionHeading
                        title="Historia Corporativa"
                        subtitle="Análisis, innovación, normalización y certificación desde 1999"
                        icon={FaLandmark}
                    />
                    <HistoryTimeline />
                </AboutSection>

                <AboutSection id="servicios">
                    <SectionHeading
                        title="Servicios al Cliente"
                        subtitle="Maquila, capacidad, calidad y acompañamiento para tu operación"
                        icon={MdPrecisionManufacturing}
                    />
                    <ServicesGrid />
                </AboutSection>

                <AboutSection id="marca" tinted>
                    <SectionHeading
                        title="Conoce nuestra marca"
                        subtitle="Videos y participaciones en exposiciones nacionales e internacionales"
                        center
                    />
                    <BrandMedia />
                </AboutSection>

                <AboutSection id="ubicacion">
                    <SectionHeading
                        title="Encuéntranos"
                        subtitle="Visítanos en nuestras instalaciones en Coatzacoalcos, Veracruz"
                        icon={IoLocationSharp}
                    />
                    <FindUs />
                </AboutSection>

                <AboutCTA />
            </div>
        </>
    );
};

export default AboutIGA;
