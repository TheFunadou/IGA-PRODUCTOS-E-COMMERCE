import { MdOpenInNew } from "react-icons/md";
import type { Certificate } from "../../data/certifications";

interface CertificateCardProps {
    certificate: Certificate;
}

/** Tarjeta de documento oficial: hoja con badge del organismo y enlace al PDF. */
const CertificateCard = ({ certificate }: CertificateCardProps) => (
    <a
        id={certificate.id}
        href={certificate.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${certificate.alt} (se abre en una pestaña nueva)`}
        className="group flex flex-col overflow-hidden rounded-2xl border border-base-200 bg-base-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
        <figure className="relative aspect-[3/4] overflow-hidden bg-white p-2">
            <span className="absolute left-2 top-2 z-10 rounded-full bg-blue-950/90 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-amber-300">
                {certificate.organism}
            </span>
            <img
                src={certificate.image}
                alt={certificate.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
        </figure>

        <div className="flex flex-1 flex-col gap-1.5 border-t border-base-200 px-3.5 py-3.5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
                {certificate.normCode}
            </p>
            <p className="text-sm font-bold leading-snug text-base-content">
                {certificate.product}
            </p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-xs font-bold text-primary">
                <MdOpenInNew aria-hidden="true" />
                Abrir documento
            </span>
        </div>
    </a>
);

export default CertificateCard;
