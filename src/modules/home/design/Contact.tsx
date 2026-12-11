import { useEffect, useState } from "react";
import { BiMessageDetail } from "react-icons/bi";
import { FaCircleQuestion } from "react-icons/fa6";
import { HiLightBulb } from "react-icons/hi2";
import { IoLocationSharp } from "react-icons/io5";
import { SectionHeading } from "./shared";
import ContactHero from "../components/contact/ContactHero";
import ContactAttentionCard from "../components/contact/ContactAttentionCard";
import ContactReasonPicker from "../components/contact/ContactReasonPicker";
import ContactComposer from "../components/contact/ContactComposer";
import ContactSupportLinks from "../components/contact/ContactSupportLinks";
import ContactVisit from "../components/contact/ContactVisit";
import ContactSection from "../components/contact/ContactSection";
import {
    getContactReason,
    type ContactReasonId,
} from "../data/contact";

const Contact = () => {
    const [selectedReasonId, setSelectedReasonId] =
        useState<ContactReasonId | null>(null);
    const selectedReason = getContactReason(selectedReasonId);

    useEffect(() => {
        document.title = "Iga Productos | Contacto";
    }, []);

    return (
        <>
            <ContactHero />
            <ContactAttentionCard />

            <div className="mx-auto max-w-7xl px-3 pt-2 sm:px-5 lg:px-8">
                <ContactSection
                    id="motivo"
                    className="pt-10 sm:pt-12"
                >
                    <SectionHeading
                        title="¿Qué necesitas resolver?"
                        subtitle="Elige un motivo y preparamos el mensaje contigo."
                        icon={BiMessageDetail}
                    />
                    <ContactReasonPicker
                        selectedReasonId={selectedReasonId}
                        onSelect={setSelectedReasonId}
                    />
                </ContactSection>

                <ContactSection id="preparar-mensaje" tinted>
                    <SectionHeading
                        title="Prepara tu mensaje"
                        subtitle="Completa los datos y elige cómo enviarlo."
                        icon={HiLightBulb}
                    />
                    <ContactComposer reason={selectedReason} />
                </ContactSection>

                <ContactSection>
                    <SectionHeading
                        title="Resuelve en un clic"
                        subtitle="Quizá tu respuesta ya está aquí."
                        icon={FaCircleQuestion}
                    />
                    <ContactSupportLinks />
                </ContactSection>

                <ContactSection id="visitanos" tinted>
                    <SectionHeading
                        title="Visítanos"
                        subtitle="Estamos en Coatzacoalcos, Veracruz."
                        icon={IoLocationSharp}
                    />
                    <ContactVisit />
                </ContactSection>
            </div>
        </>
    );
};

export default Contact;
