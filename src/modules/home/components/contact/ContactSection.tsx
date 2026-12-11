import type { ReactNode } from "react";
import clsx from "clsx";

interface ContactSectionProps {
    id?: string;
    tinted?: boolean;
    className?: string;
    children: ReactNode;
}

const ContactSection = ({
    id,
    tinted = false,
    className,
    children,
}: ContactSectionProps) => (
    <section
        id={id}
        className={clsx(
            "scroll-mt-28 py-8 sm:py-10",
            tinted && "border-y border-base-200/60 bg-base-200/25",
            className
        )}
    >
        {children}
    </section>
);

export default ContactSection;
